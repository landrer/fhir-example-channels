/**
 * Mirth Connect 4.5.2 JavaScript Transformer
 * Loops through OBX segments and creates channel map variables
 * Channel variable name format: "obx" + SetID
 * Channel variable value: OBX.4 (Observation Sub-ID)
 */

// Loop through all OBX segments in the message
for (var i = 0; i < msg['OBX'].length(); i++) {
    try {
        // Get the current OBX segment
        var obxSegment = msg['OBX'][i];
        
        // Get the Set ID (OBX.1) - this is the sequence number of the OBX segment
        var setId = obxSegment['OBX.1'].toString();
        
        // Get OBX.4 (Observation Sub-ID) - this will be the value stored in the channel map
        var obx4Value = obxSegment['OBX.4'].toString();
        
        // Create the channel map variable name: "obx" + SetID
        var channelVariableName = "obx" + setId;
        
        // Set the channel map variable
        channelMap.put(channelVariableName, obx4Value);
        
        // Optional: Log the creation of each variable for debugging
        logger.info("Created channel variable: " + channelVariableName + " = " + obx4Value);
        
    } catch (e) {
        // Handle any errors for individual OBX segments
        logger.error("Error processing OBX segment " + i + ": " + e.message);
    }
}

// Optional: Log the total number of OBX segments processed
logger.info("Processed " + msg['OBX'].length() + " OBX segments");

// Alternative approach using for-each loop (Mirth Connect style)
/*
for each (obx in msg.OBX) {
    try {
        var setId = obx['OBX.1'].toString();
        var obx4Value = obx['OBX.4'].toString();
        var channelVariableName = "obx" + setId;
        
        channelMap.put(channelVariableName, obx4Value);
        logger.info("Created channel variable: " + channelVariableName + " = " + obx4Value);
    } catch (e) {
        logger.error("Error processing OBX segment: " + e.message);
    }
}
*/

// Example of how to access the created variables later:
// var obx1Value = channelMap.get("obx1");
// var obx2Value = channelMap.get("obx2");
// etc.