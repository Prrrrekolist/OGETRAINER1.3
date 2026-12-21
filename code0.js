gdjs._1052_1077_1085_1102Code = {};
gdjs._1052_1077_1085_1102Code.localVariables = [];
gdjs._1052_1077_1085_1102Code.idToCallbackMap = new Map();
gdjs._1052_1077_1085_1102Code.GD_951052_951040_951058_951045_951052_951040_951058_951048_951050_951040Objects1= [];
gdjs._1052_1077_1085_1102Code.GD_951052_951040_951058_951045_951052_951040_951058_951048_951050_951040Objects2= [];
gdjs._1052_1077_1085_1102Code.GD_951056_951059_951057_951057_951050_951048_951049_9595_951071_951047_951067_951050Objects1= [];
gdjs._1052_1077_1085_1102Code.GD_951056_951059_951057_951057_951050_951048_951049_9595_951071_951047_951067_951050Objects2= [];
gdjs._1052_1077_1085_1102Code.GD_951048_951053_951060_951054_951056_951052_951040_951058_951048_951050_951040Objects1= [];
gdjs._1052_1077_1085_1102Code.GD_951048_951053_951060_951054_951056_951052_951040_951058_951048_951050_951040Objects2= [];
gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1= [];
gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects2= [];
gdjs._1052_1077_1085_1102Code.GD_951085_951072_951079_951074_951072_951085_951080_951077Objects1= [];
gdjs._1052_1077_1085_1102Code.GD_951085_951072_951079_951074_951072_951085_951080_951077Objects2= [];
gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1= [];
gdjs._1052_1077_1085_1102Code.GDMENUINFObjects2= [];
gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1= [];
gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects2= [];
gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1= [];
gdjs._1052_1077_1085_1102Code.GDMENURUSObjects2= [];
gdjs._1052_1077_1085_1102Code.GDNewSprite2Objects1= [];
gdjs._1052_1077_1085_1102Code.GDNewSprite2Objects2= [];
gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1= [];
gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects2= [];
gdjs._1052_1077_1085_1102Code.GD_951054_951041_951065_951045_951057_951058_951042_951054Objects1= [];
gdjs._1052_1077_1085_1102Code.GD_951054_951041_951065_951045_951057_951058_951042_951054Objects2= [];
gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1= [];
gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects2= [];
gdjs._1052_1077_1085_1102Code.GD_951041_951048_951054_951051_951054_951043_951048_951071Objects1= [];
gdjs._1052_1077_1085_1102Code.GD_951041_951048_951054_951051_951054_951043_951048_951071Objects2= [];
gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1= [];
gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects2= [];
gdjs._1052_1077_1085_1102Code.GD_951051_951048_951058_951056_951040Objects1= [];
gdjs._1052_1077_1085_1102Code.GD_951051_951048_951058_951056_951040Objects2= [];


gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUMATHObjects1Objects = Hashtable.newFrom({"MENUMATH": gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1});
gdjs._1052_1077_1085_1102Code.asyncCallback15217244 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("MENUMATH"), gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects2);

{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Math", false);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects2.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects2[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
gdjs._1052_1077_1085_1102Code.localVariables.length = 0;
}
gdjs._1052_1077_1085_1102Code.idToCallbackMap.set(15217244, gdjs._1052_1077_1085_1102Code.asyncCallback15217244);
gdjs._1052_1077_1085_1102Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
for (const obj of gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1) asyncObjectsList.addObject("MENUMATH", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs._1052_1077_1085_1102Code.asyncCallback15217244(runtimeScene, asyncObjectsList)), 15217244, asyncObjectsList);
}
}

}


};gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENURUSObjects1Objects = Hashtable.newFrom({"MENURUS": gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1});
gdjs._1052_1077_1085_1102Code.asyncCallback15219524 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("MENURUS"), gdjs._1052_1077_1085_1102Code.GDMENURUSObjects2);

{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Rus", false);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENURUSObjects2.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENURUSObjects2[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
gdjs._1052_1077_1085_1102Code.localVariables.length = 0;
}
gdjs._1052_1077_1085_1102Code.idToCallbackMap.set(15219524, gdjs._1052_1077_1085_1102Code.asyncCallback15219524);
gdjs._1052_1077_1085_1102Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
for (const obj of gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1) asyncObjectsList.addObject("MENURUS", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs._1052_1077_1085_1102Code.asyncCallback15219524(runtimeScene, asyncObjectsList)), 15219524, asyncObjectsList);
}
}

}


};gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUINFObjects1Objects = Hashtable.newFrom({"MENUINF": gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1});
gdjs._1052_1077_1085_1102Code.asyncCallback15221716 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("MENUINF"), gdjs._1052_1077_1085_1102Code.GDMENUINFObjects2);

{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Inf", false);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUINFObjects2.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUINFObjects2[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
gdjs._1052_1077_1085_1102Code.localVariables.length = 0;
}
gdjs._1052_1077_1085_1102Code.idToCallbackMap.set(15221716, gdjs._1052_1077_1085_1102Code.asyncCallback15221716);
gdjs._1052_1077_1085_1102Code.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
for (const obj of gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1) asyncObjectsList.addObject("MENUINF", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs._1052_1077_1085_1102Code.asyncCallback15221716(runtimeScene, asyncObjectsList)), 15221716, asyncObjectsList);
}
}

}


};gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENULITRAObjects1Objects = Hashtable.newFrom({"MENULITRA": gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1});
gdjs._1052_1077_1085_1102Code.asyncCallback15224188 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("MENULITRA"), gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects2);

{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Litra", false);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects2.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects2[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
gdjs._1052_1077_1085_1102Code.localVariables.length = 0;
}
gdjs._1052_1077_1085_1102Code.idToCallbackMap.set(15224188, gdjs._1052_1077_1085_1102Code.asyncCallback15224188);
gdjs._1052_1077_1085_1102Code.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
for (const obj of gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1) asyncObjectsList.addObject("MENULITRA", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs._1052_1077_1085_1102Code.asyncCallback15224188(runtimeScene, asyncObjectsList)), 15224188, asyncObjectsList);
}
}

}


};gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUBIOObjects1Objects = Hashtable.newFrom({"MENUBIO": gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1});
gdjs._1052_1077_1085_1102Code.asyncCallback15226324 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("MENUBIO"), gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects2);

{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "BIO", false);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects2.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects2[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
gdjs._1052_1077_1085_1102Code.localVariables.length = 0;
}
gdjs._1052_1077_1085_1102Code.idToCallbackMap.set(15226324, gdjs._1052_1077_1085_1102Code.asyncCallback15226324);
gdjs._1052_1077_1085_1102Code.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
for (const obj of gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1) asyncObjectsList.addObject("MENUBIO", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs._1052_1077_1085_1102Code.asyncCallback15226324(runtimeScene, asyncObjectsList)), 15226324, asyncObjectsList);
}
}

}


};gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUOBCHObjects1Objects = Hashtable.newFrom({"MENUOBCH": gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1});
gdjs._1052_1077_1085_1102Code.asyncCallback15228708 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("MENUOBCH"), gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects2);

{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Obchestvo", false);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects2.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects2[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
gdjs._1052_1077_1085_1102Code.localVariables.length = 0;
}
gdjs._1052_1077_1085_1102Code.idToCallbackMap.set(15228708, gdjs._1052_1077_1085_1102Code.asyncCallback15228708);
gdjs._1052_1077_1085_1102Code.eventsList5 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._1052_1077_1085_1102Code.localVariables);
for (const obj of gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1) asyncObjectsList.addObject("MENUOBCH", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs._1052_1077_1085_1102Code.asyncCallback15228708(runtimeScene, asyncObjectsList)), 15228708, asyncObjectsList);
}
}

}


};gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUMATHObjects1Objects = Hashtable.newFrom({"MENUMATH": gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENURUSObjects1Objects = Hashtable.newFrom({"MENURUS": gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUINFObjects1Objects = Hashtable.newFrom({"MENUINF": gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENULITRAObjects1Objects = Hashtable.newFrom({"MENULITRA": gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUBIOObjects1Objects = Hashtable.newFrom({"MENUBIO": gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUOBCHObjects1Objects = Hashtable.newFrom({"MENUOBCH": gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUMATHObjects1Objects = Hashtable.newFrom({"MENUMATH": gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENURUSObjects1Objects = Hashtable.newFrom({"MENURUS": gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUINFObjects1Objects = Hashtable.newFrom({"MENUINF": gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENULITRAObjects1Objects = Hashtable.newFrom({"MENULITRA": gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUBIOObjects1Objects = Hashtable.newFrom({"MENUBIO": gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUOBCHObjects1Objects = Hashtable.newFrom({"MENUOBCH": gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUMATHObjects1Objects = Hashtable.newFrom({"MENUMATH": gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENURUSObjects1Objects = Hashtable.newFrom({"MENURUS": gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUINFObjects1Objects = Hashtable.newFrom({"MENUINF": gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENULITRAObjects1Objects = Hashtable.newFrom({"MENULITRA": gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUBIOObjects1Objects = Hashtable.newFrom({"MENUBIO": gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1});
gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUOBCHObjects1Objects = Hashtable.newFrom({"MENUOBCH": gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1});
gdjs._1052_1077_1085_1102Code.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1);
{gdjs.evtTools.sound.playSound(runtimeScene, "mixkit-tech-house-vibes-130.mp3", true, 70, 1);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUMATH"), gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUMATHObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(0);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.3, false);
}
}

{ //Subevents
gdjs._1052_1077_1085_1102Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENURUS"), gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENURUSObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(0);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.3, false);
}
}

{ //Subevents
gdjs._1052_1077_1085_1102Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUINF"), gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUINFObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(5).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(6).setNumber(0);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.3, false);
}
}

{ //Subevents
gdjs._1052_1077_1085_1102Code.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENULITRA"), gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENULITRAObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(9).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(10).setNumber(0);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.3, false);
}
}

{ //Subevents
gdjs._1052_1077_1085_1102Code.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUBIO"), gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUBIOObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(11).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(12).setNumber(0);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.3, false);
}
}

{ //Subevents
gdjs._1052_1077_1085_1102Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUOBCH"), gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUOBCHObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(0);
}
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.3, false);
}
}

{ //Subevents
gdjs._1052_1077_1085_1102Code.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUMATH"), gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUMATHObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENURUS"), gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENURUSObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUINF"), gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUINFObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENULITRA"), gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENULITRAObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUBIO"), gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUBIOObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUOBCH"), gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUOBCHObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUMATH"), gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUMATHObjects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENURUS"), gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENURUSObjects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUINF"), gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUINFObjects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENULITRA"), gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENULITRAObjects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUBIO"), gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUBIOObjects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUOBCH"), gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUOBCHObjects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1 */
{for(var i = 0, len = gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1.length ;i < len;++i) {
    gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUMATH"), gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUMATHObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Яркий щелчок кнопки 1.mp3", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENURUS"), gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENURUSObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Яркий щелчок кнопки 1.mp3", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUINF"), gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUINFObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Яркий щелчок кнопки 1.mp3", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENULITRA"), gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENULITRAObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Яркий щелчок кнопки 1.mp3", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUBIO"), gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUBIOObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Яркий щелчок кнопки 1.mp3", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENUOBCH"), gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._1052_1077_1085_1102Code.mapOfGDgdjs_9546_95951052_95951077_95951085_95951102Code_9546GDMENUOBCHObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Яркий щелчок кнопки 1.mp3", false, 100, 1);
}
}

}


};

gdjs._1052_1077_1085_1102Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._1052_1077_1085_1102Code.GD_951052_951040_951058_951045_951052_951040_951058_951048_951050_951040Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951052_951040_951058_951045_951052_951040_951058_951048_951050_951040Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951056_951059_951057_951057_951050_951048_951049_9595_951071_951047_951067_951050Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951056_951059_951057_951057_951050_951048_951049_9595_951071_951047_951067_951050Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951048_951053_951060_951054_951056_951052_951040_951058_951048_951050_951040Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951048_951053_951060_951054_951056_951052_951040_951058_951048_951050_951040Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951085_951072_951079_951074_951072_951085_951080_951077Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951085_951072_951079_951074_951072_951085_951080_951077Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUINFObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENURUSObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDNewSprite2Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDNewSprite2Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951054_951041_951065_951045_951057_951058_951042_951054Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951054_951041_951065_951045_951057_951058_951042_951054Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951041_951048_951054_951051_951054_951043_951048_951071Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951041_951048_951054_951051_951054_951043_951048_951071Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951051_951048_951058_951056_951040Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951051_951048_951058_951056_951040Objects2.length = 0;

gdjs._1052_1077_1085_1102Code.eventsList6(runtimeScene);
gdjs._1052_1077_1085_1102Code.GD_951052_951040_951058_951045_951052_951040_951058_951048_951050_951040Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951052_951040_951058_951045_951052_951040_951058_951048_951050_951040Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951056_951059_951057_951057_951050_951048_951049_9595_951071_951047_951067_951050Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951056_951059_951057_951057_951050_951048_951049_9595_951071_951047_951067_951050Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951048_951053_951060_951054_951056_951052_951040_951058_951048_951050_951040Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951048_951053_951060_951054_951056_951052_951040_951058_951048_951050_951040Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDNewSpriteObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951085_951072_951079_951074_951072_951085_951080_951077Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951085_951072_951079_951074_951072_951085_951080_951077Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUINFObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUINFObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUMATHObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENURUSObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENURUSObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDNewSprite2Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDNewSprite2Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUOBCHObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951054_951041_951065_951045_951057_951058_951042_951054Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951054_951041_951065_951045_951057_951058_951042_951054Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENUBIOObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951041_951048_951054_951051_951054_951043_951048_951071Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951041_951048_951054_951051_951054_951043_951048_951071Objects2.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects1.length = 0;
gdjs._1052_1077_1085_1102Code.GDMENULITRAObjects2.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951051_951048_951058_951056_951040Objects1.length = 0;
gdjs._1052_1077_1085_1102Code.GD_951051_951048_951058_951056_951040Objects2.length = 0;


return;

}

gdjs['_1052_1077_1085_1102Code'] = gdjs._1052_1077_1085_1102Code;
