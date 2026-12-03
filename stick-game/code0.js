gdjs.GameCode = {};
gdjs.GameCode.localVariables = [];
gdjs.GameCode.idToCallbackMap = new Map();
gdjs.GameCode.GDJumpblock2Objects1_1final = [];

gdjs.GameCode.GDPlayerObjects1_1final = [];

gdjs.GameCode.GDPlayerObjects1= [];
gdjs.GameCode.GDPlayerObjects2= [];
gdjs.GameCode.GDFloorObjects1= [];
gdjs.GameCode.GDFloorObjects2= [];
gdjs.GameCode.GDSpikeObjects1= [];
gdjs.GameCode.GDSpikeObjects2= [];
gdjs.GameCode.GDRedDoubleOutlineHeartObjects1= [];
gdjs.GameCode.GDRedDoubleOutlineHeartObjects2= [];
gdjs.GameCode.GDJumpblock2Objects1= [];
gdjs.GameCode.GDJumpblock2Objects2= [];
gdjs.GameCode.GDVignetteObjects1= [];
gdjs.GameCode.GDVignetteObjects2= [];
gdjs.GameCode.GDTextObjects1= [];
gdjs.GameCode.GDTextObjects2= [];
gdjs.GameCode.GDLadderObjects1= [];
gdjs.GameCode.GDLadderObjects2= [];
gdjs.GameCode.GDgo_9595thru_9595floorObjects1= [];
gdjs.GameCode.GDgo_9595thru_9595floorObjects2= [];
gdjs.GameCode.GDis_9595that_9595it_9595Objects1= [];
gdjs.GameCode.GDis_9595that_9595it_9595Objects2= [];
gdjs.GameCode.GDare_9595you_9595just_9595deadObjects1= [];
gdjs.GameCode.GDare_9595you_9595just_9595deadObjects2= [];
gdjs.GameCode.GDwait_9595_9595_9595Objects1= [];
gdjs.GameCode.GDwait_9595_9595_9595Objects2= [];
gdjs.GameCode.GDI_9595think_9595you_9595are_9595gonna_9595be_9595okObjects1= [];
gdjs.GameCode.GDI_9595think_9595you_9595are_9595gonna_9595be_9595okObjects2= [];
gdjs.GameCode.GDYOU_9595WINObjects1= [];
gdjs.GameCode.GDYOU_9595WINObjects2= [];
gdjs.GameCode.GDNewSpriteObjects1= [];
gdjs.GameCode.GDNewSpriteObjects2= [];
gdjs.GameCode.GDEnd_9595DialogObjects1= [];
gdjs.GameCode.GDEnd_9595DialogObjects2= [];
gdjs.GameCode.GDBoundaryObjects1= [];
gdjs.GameCode.GDBoundaryObjects2= [];


gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.GameCode.GDPlayerObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDJumpblock2Objects1Objects = Hashtable.newFrom({"Jumpblock2": gdjs.GameCode.GDJumpblock2Objects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.GameCode.GDPlayerObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDSpikeObjects1Objects = Hashtable.newFrom({"Spike": gdjs.GameCode.GDSpikeObjects1});
gdjs.GameCode.asyncCallback15007068 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.GameCode.GDPlayerObjects2);

gdjs.copyArray(asyncObjectsList.getObjects("Vignette"), gdjs.GameCode.GDVignetteObjects2);

{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects2[i].getBehavior("Effect").enableEffect("Red Tint", false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDVignetteObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDVignetteObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDVignetteObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDVignetteObjects2[i].getBehavior("Effect").enableEffect("Red Tint", false);
}
}
gdjs.GameCode.localVariables.length = 0;
}
gdjs.GameCode.idToCallbackMap.set(15007068, gdjs.GameCode.asyncCallback15007068);
gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameCode.localVariables);
for (const obj of gdjs.GameCode.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
for (const obj of gdjs.GameCode.GDVignetteObjects1) asyncObjectsList.addObject("Vignette", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.GameCode.asyncCallback15007068(runtimeScene, asyncObjectsList)), 15007068, asyncObjectsList);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.GameCode.GDPlayerObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDJumpblock2Objects2Objects = Hashtable.newFrom({"Jumpblock2": gdjs.GameCode.GDJumpblock2Objects2});
gdjs.GameCode.asyncCallback16156100 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Vignette"), gdjs.GameCode.GDVignetteObjects2);

{for(var i = 0, len = gdjs.GameCode.GDVignetteObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDVignetteObjects2[i].getBehavior("Effect").enableEffect("Green Tint", false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDVignetteObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDVignetteObjects2[i].hide();
}
}
gdjs.GameCode.localVariables.length = 0;
}
gdjs.GameCode.idToCallbackMap.set(16156100, gdjs.GameCode.asyncCallback16156100);
gdjs.GameCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameCode.localVariables);
for (const obj of gdjs.GameCode.GDVignetteObjects1) asyncObjectsList.addObject("Vignette", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.GameCode.asyncCallback16156100(runtimeScene, asyncObjectsList)), 16156100, asyncObjectsList);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.GameCode.GDNewSpriteObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.GameCode.GDPlayerObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBoundaryObjects1Objects = Hashtable.newFrom({"Boundary": gdjs.GameCode.GDBoundaryObjects1});
gdjs.GameCode.eventsList2 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(runtimeScene.getObjects("Jumpblock2"), gdjs.GameCode.GDJumpblock2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPlayerObjects1Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDJumpblock2Objects1Objects, false, runtimeScene, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isUsingControl("Jump") ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPlayerObjects1[k] = gdjs.GameCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19214908);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "29251f05fe588fd00def55b4f84b31c9e2589a9c4440972af44a5eeb5ecb2310_sfx_jump-high.ogg", false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("End_Dialog"), gdjs.GameCode.GDEnd_9595DialogObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Vignette"), gdjs.GameCode.GDVignetteObjects1);
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").setJumpSpeed(gdjs.GameCode.GDPlayerObjects1[i].getVariables().getFromIndex(0).getAsNumber());
}
}
{for(var i = 0, len = gdjs.GameCode.GDVignetteObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDVignetteObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDEnd_9595DialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDEnd_9595DialogObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.doesSceneExist(runtimeScene, "Game");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("RedDoubleOutlineHeart"), gdjs.GameCode.GDRedDoubleOutlineHeartObjects1);
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 2, "", 0);
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.GameCode.GDRedDoubleOutlineHeartObjects1.length !== 0 ? gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[0] : null), (gdjs.GameCode.GDPlayerObjects1.length !== 0 ? gdjs.GameCode.GDPlayerObjects1[0] : null));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);

elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_1 = true;
        gdjs.GameCode.GDPlayerObjects1[k] = gdjs.GameCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDPlayerObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_1 = true;
        gdjs.GameCode.GDPlayerObjects1[k] = gdjs.GameCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDPlayerObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Walk");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.GameCode.GDPlayerObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.GameCode.GDPlayerObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.GameCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPlayerObjects2[i].getBehavior("PlatformerObject").isFalling() ) {
        isConditionTrue_1 = true;
        gdjs.GameCode.GDPlayerObjects2[k] = gdjs.GameCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.GameCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.GameCode.GDPlayerObjects1_1final.indexOf(gdjs.GameCode.GDPlayerObjects2[j]) === -1 )
            gdjs.GameCode.GDPlayerObjects1_1final.push(gdjs.GameCode.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.GameCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPlayerObjects2[i].getBehavior("PlatformerObject").isUsingControl("Jump") ) {
        isConditionTrue_1 = true;
        gdjs.GameCode.GDPlayerObjects2[k] = gdjs.GameCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.GameCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.GameCode.GDPlayerObjects1_1final.indexOf(gdjs.GameCode.GDPlayerObjects2[j]) === -1 )
            gdjs.GameCode.GDPlayerObjects1_1final.push(gdjs.GameCode.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.GameCode.GDPlayerObjects1_1final, gdjs.GameCode.GDPlayerObjects1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Jump");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Spike"), gdjs.GameCode.GDSpikeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPlayerObjects1Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDSpikeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15006804);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("RedDoubleOutlineHeart"), gdjs.GameCode.GDRedDoubleOutlineHeartObjects1);
gdjs.copyArray(runtimeScene.getObjects("Vignette"), gdjs.GameCode.GDVignetteObjects1);
{gdjs.evtTools.sound.playSound(runtimeScene, "b78a7094de394de59ccae643c7e862fe6b2f51c63e7a9dd91121b9b753e06bd9_sfx_hurt.ogg", false, 100, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").setCanJump();
}
}
{for(var i = 0, len = gdjs.GameCode.GDVignetteObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDVignetteObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDVignetteObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDVignetteObjects1[i].getBehavior("Effect").enableEffect("Red Tint", true);
}
}
{for(var i = 0, len = gdjs.GameCode.GDRedDoubleOutlineHeartObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[i].SetValue(gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[i].Value(null) - (1), null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Jump");
}
}
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("Effect").enableEffect("Red Tint", true);
}
}

{ //Subevents
gdjs.GameCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("RedDoubleOutlineHeart"), gdjs.GameCode.GDRedDoubleOutlineHeartObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedDoubleOutlineHeartObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[i].Value(null) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[k] = gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDRedDoubleOutlineHeartObjects1.length = k;
if (isConditionTrue_0) {
}

}


{

gdjs.GameCode.GDJumpblock2Objects1.length = 0;

gdjs.GameCode.GDPlayerObjects1.length = 0;


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.GameCode.GDJumpblock2Objects1_1final.length = 0;
gdjs.GameCode.GDPlayerObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Jumpblock2"), gdjs.GameCode.GDJumpblock2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPlayerObjects2Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDJumpblock2Objects2Objects, false, runtimeScene, true);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.GameCode.GDJumpblock2Objects2.length; j < jLen ; ++j) {
        if ( gdjs.GameCode.GDJumpblock2Objects1_1final.indexOf(gdjs.GameCode.GDJumpblock2Objects2[j]) === -1 )
            gdjs.GameCode.GDJumpblock2Objects1_1final.push(gdjs.GameCode.GDJumpblock2Objects2[j]);
    }
    for (let j = 0, jLen = gdjs.GameCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.GameCode.GDPlayerObjects1_1final.indexOf(gdjs.GameCode.GDPlayerObjects2[j]) === -1 )
            gdjs.GameCode.GDPlayerObjects1_1final.push(gdjs.GameCode.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.GameCode.GDJumpblock2Objects1_1final, gdjs.GameCode.GDJumpblock2Objects1);
gdjs.copyArray(gdjs.GameCode.GDPlayerObjects1_1final, gdjs.GameCode.GDPlayerObjects1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Vignette"), gdjs.GameCode.GDVignetteObjects1);
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").setCanJump();
}
}
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 0.5);
}
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").setJumpSpeed(1500);
}
}
{for(var i = 0, len = gdjs.GameCode.GDVignetteObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDVignetteObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDVignetteObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDVignetteObjects1[i].getBehavior("Effect").enableEffect("Green Tint", true);
}
}

{ //Subevents
gdjs.GameCode.eventsList1(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").setJumpSpeed(gdjs.GameCode.GDPlayerObjects1[i].getVariables().getFromIndex(0).getAsNumber());
}
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.doesSceneExist(runtimeScene, "Game");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.GameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPlayerObjects1[i].getBehavior("WallJump").SetJumpTimeFrame(0.5, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.GameCode.GDNewSpriteObjects1);

elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDNewSpriteObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("End_Dialog"), gdjs.GameCode.GDEnd_9595DialogObjects1);
{for(var i = 0, len = gdjs.GameCode.GDEnd_9595DialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDEnd_9595DialogObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("End_Dialog"), gdjs.GameCode.GDEnd_9595DialogObjects1);
{for(var i = 0, len = gdjs.GameCode.GDEnd_9595DialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDEnd_9595DialogObjects1[i].hide();
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.GameCode.GDBoundaryObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPlayerObjects1Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBoundaryObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RedDoubleOutlineHeart"), gdjs.GameCode.GDRedDoubleOutlineHeartObjects1);
{for(var i = 0, len = gdjs.GameCode.GDRedDoubleOutlineHeartObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[i].SetValue(0, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("RedDoubleOutlineHeart"), gdjs.GameCode.GDRedDoubleOutlineHeartObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedDoubleOutlineHeartObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[i].IsEmpty(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[k] = gdjs.GameCode.GDRedDoubleOutlineHeartObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDRedDoubleOutlineHeartObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.doesSceneExist(runtimeScene, "Game");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(16706660);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "b4815b730ea5946a1b2d0e32a5cec91c8a1a0bb07be1fa2e5ba2e03b69d75437_Hold on a Sec.aac", false, 60, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPlayerObjects1[k] = gdjs.GameCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19487124);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "fa41a561097bc1539be1eadf822c4e0c83694be29e2418c8b5e6de49ff78bb46_Jump 4.aac", false, 100, 1);
}
}

}

}

};

gdjs.GameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameCode.GDPlayerObjects1.length = 0;
gdjs.GameCode.GDPlayerObjects2.length = 0;
gdjs.GameCode.GDFloorObjects1.length = 0;
gdjs.GameCode.GDFloorObjects2.length = 0;
gdjs.GameCode.GDSpikeObjects1.length = 0;
gdjs.GameCode.GDSpikeObjects2.length = 0;
gdjs.GameCode.GDRedDoubleOutlineHeartObjects1.length = 0;
gdjs.GameCode.GDRedDoubleOutlineHeartObjects2.length = 0;
gdjs.GameCode.GDJumpblock2Objects1.length = 0;
gdjs.GameCode.GDJumpblock2Objects2.length = 0;
gdjs.GameCode.GDVignetteObjects1.length = 0;
gdjs.GameCode.GDVignetteObjects2.length = 0;
gdjs.GameCode.GDTextObjects1.length = 0;
gdjs.GameCode.GDTextObjects2.length = 0;
gdjs.GameCode.GDLadderObjects1.length = 0;
gdjs.GameCode.GDLadderObjects2.length = 0;
gdjs.GameCode.GDgo_9595thru_9595floorObjects1.length = 0;
gdjs.GameCode.GDgo_9595thru_9595floorObjects2.length = 0;
gdjs.GameCode.GDis_9595that_9595it_9595Objects1.length = 0;
gdjs.GameCode.GDis_9595that_9595it_9595Objects2.length = 0;
gdjs.GameCode.GDare_9595you_9595just_9595deadObjects1.length = 0;
gdjs.GameCode.GDare_9595you_9595just_9595deadObjects2.length = 0;
gdjs.GameCode.GDwait_9595_9595_9595Objects1.length = 0;
gdjs.GameCode.GDwait_9595_9595_9595Objects2.length = 0;
gdjs.GameCode.GDI_9595think_9595you_9595are_9595gonna_9595be_9595okObjects1.length = 0;
gdjs.GameCode.GDI_9595think_9595you_9595are_9595gonna_9595be_9595okObjects2.length = 0;
gdjs.GameCode.GDYOU_9595WINObjects1.length = 0;
gdjs.GameCode.GDYOU_9595WINObjects2.length = 0;
gdjs.GameCode.GDNewSpriteObjects1.length = 0;
gdjs.GameCode.GDNewSpriteObjects2.length = 0;
gdjs.GameCode.GDEnd_9595DialogObjects1.length = 0;
gdjs.GameCode.GDEnd_9595DialogObjects2.length = 0;
gdjs.GameCode.GDBoundaryObjects1.length = 0;
gdjs.GameCode.GDBoundaryObjects2.length = 0;

gdjs.GameCode.eventsList2(runtimeScene);
gdjs.GameCode.GDPlayerObjects1.length = 0;
gdjs.GameCode.GDPlayerObjects2.length = 0;
gdjs.GameCode.GDFloorObjects1.length = 0;
gdjs.GameCode.GDFloorObjects2.length = 0;
gdjs.GameCode.GDSpikeObjects1.length = 0;
gdjs.GameCode.GDSpikeObjects2.length = 0;
gdjs.GameCode.GDRedDoubleOutlineHeartObjects1.length = 0;
gdjs.GameCode.GDRedDoubleOutlineHeartObjects2.length = 0;
gdjs.GameCode.GDJumpblock2Objects1.length = 0;
gdjs.GameCode.GDJumpblock2Objects2.length = 0;
gdjs.GameCode.GDVignetteObjects1.length = 0;
gdjs.GameCode.GDVignetteObjects2.length = 0;
gdjs.GameCode.GDTextObjects1.length = 0;
gdjs.GameCode.GDTextObjects2.length = 0;
gdjs.GameCode.GDLadderObjects1.length = 0;
gdjs.GameCode.GDLadderObjects2.length = 0;
gdjs.GameCode.GDgo_9595thru_9595floorObjects1.length = 0;
gdjs.GameCode.GDgo_9595thru_9595floorObjects2.length = 0;
gdjs.GameCode.GDis_9595that_9595it_9595Objects1.length = 0;
gdjs.GameCode.GDis_9595that_9595it_9595Objects2.length = 0;
gdjs.GameCode.GDare_9595you_9595just_9595deadObjects1.length = 0;
gdjs.GameCode.GDare_9595you_9595just_9595deadObjects2.length = 0;
gdjs.GameCode.GDwait_9595_9595_9595Objects1.length = 0;
gdjs.GameCode.GDwait_9595_9595_9595Objects2.length = 0;
gdjs.GameCode.GDI_9595think_9595you_9595are_9595gonna_9595be_9595okObjects1.length = 0;
gdjs.GameCode.GDI_9595think_9595you_9595are_9595gonna_9595be_9595okObjects2.length = 0;
gdjs.GameCode.GDYOU_9595WINObjects1.length = 0;
gdjs.GameCode.GDYOU_9595WINObjects2.length = 0;
gdjs.GameCode.GDNewSpriteObjects1.length = 0;
gdjs.GameCode.GDNewSpriteObjects2.length = 0;
gdjs.GameCode.GDEnd_9595DialogObjects1.length = 0;
gdjs.GameCode.GDEnd_9595DialogObjects2.length = 0;
gdjs.GameCode.GDBoundaryObjects1.length = 0;
gdjs.GameCode.GDBoundaryObjects2.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
