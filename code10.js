gdjs.LitraResultCode = {};
gdjs.LitraResultCode.localVariables = [];
gdjs.LitraResultCode.idToCallbackMap = new Map();
gdjs.LitraResultCode.GDReturnToMenuObjects1= [];
gdjs.LitraResultCode.GDReturnToMenuObjects2= [];
gdjs.LitraResultCode.GDNewSpriteObjects1= [];
gdjs.LitraResultCode.GDNewSpriteObjects2= [];
gdjs.LitraResultCode.GDNewSprite2Objects1= [];
gdjs.LitraResultCode.GDNewSprite2Objects2= [];
gdjs.LitraResultCode.GDINFRESULTObjects1= [];
gdjs.LitraResultCode.GDINFRESULTObjects2= [];
gdjs.LitraResultCode.GDResultGradeObjects1= [];
gdjs.LitraResultCode.GDResultGradeObjects2= [];
gdjs.LitraResultCode.GDNewSprite3Objects1= [];
gdjs.LitraResultCode.GDNewSprite3Objects2= [];
gdjs.LitraResultCode.GDNewSprite4Objects1= [];
gdjs.LitraResultCode.GDNewSprite4Objects2= [];


gdjs.LitraResultCode.mapOfGDgdjs_9546LitraResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.LitraResultCode.GDNewSprite3Objects1});
gdjs.LitraResultCode.mapOfGDgdjs_9546LitraResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.LitraResultCode.GDNewSprite3Objects1});
gdjs.LitraResultCode.mapOfGDgdjs_9546LitraResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.LitraResultCode.GDNewSprite3Objects1});
gdjs.LitraResultCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("INFRESULT"), gdjs.LitraResultCode.GDINFRESULTObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.LitraResultCode.GDNewSpriteObjects1);
{for(var i = 0, len = gdjs.LitraResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.LitraResultCode.GDINFRESULTObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDINFRESULTObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(10))) + " из " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9))) + " (" + gdjs.evtTools.common.toString(Math.round(100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(10)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9)))) + "%)");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.LitraResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LitraResultCode.mapOfGDgdjs_9546LitraResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.LitraResultCode.GDNewSpriteObjects1);
/* Reuse gdjs.LitraResultCode.GDNewSprite3Objects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Меню", false);
}
{for(var i = 0, len = gdjs.LitraResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1, false);
}
}
{for(var i = 0, len = gdjs.LitraResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.LitraResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LitraResultCode.mapOfGDgdjs_9546LitraResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.LitraResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.LitraResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.LitraResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.LitraResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.LitraResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.LitraResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LitraResultCode.mapOfGDgdjs_9546LitraResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs.LitraResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.LitraResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.LitraResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.LitraResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.LitraResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(10)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9)) >= 90);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.LitraResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.LitraResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Отлично!");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(10)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9)) >= 70);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(10)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9)) < 90);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.LitraResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.LitraResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Хорошо!");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(10)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9)) >= 50);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(10)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9)) < 70);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.LitraResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.LitraResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Неплохо, но есть куда расти");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(10)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9)) < 50);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.LitraResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.LitraResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.LitraResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Стоит повторить темы");
}
}
}

}


};

gdjs.LitraResultCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LitraResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.LitraResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.LitraResultCode.GDNewSpriteObjects1.length = 0;
gdjs.LitraResultCode.GDNewSpriteObjects2.length = 0;
gdjs.LitraResultCode.GDNewSprite2Objects1.length = 0;
gdjs.LitraResultCode.GDNewSprite2Objects2.length = 0;
gdjs.LitraResultCode.GDINFRESULTObjects1.length = 0;
gdjs.LitraResultCode.GDINFRESULTObjects2.length = 0;
gdjs.LitraResultCode.GDResultGradeObjects1.length = 0;
gdjs.LitraResultCode.GDResultGradeObjects2.length = 0;
gdjs.LitraResultCode.GDNewSprite3Objects1.length = 0;
gdjs.LitraResultCode.GDNewSprite3Objects2.length = 0;
gdjs.LitraResultCode.GDNewSprite4Objects1.length = 0;
gdjs.LitraResultCode.GDNewSprite4Objects2.length = 0;

gdjs.LitraResultCode.eventsList0(runtimeScene);
gdjs.LitraResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.LitraResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.LitraResultCode.GDNewSpriteObjects1.length = 0;
gdjs.LitraResultCode.GDNewSpriteObjects2.length = 0;
gdjs.LitraResultCode.GDNewSprite2Objects1.length = 0;
gdjs.LitraResultCode.GDNewSprite2Objects2.length = 0;
gdjs.LitraResultCode.GDINFRESULTObjects1.length = 0;
gdjs.LitraResultCode.GDINFRESULTObjects2.length = 0;
gdjs.LitraResultCode.GDResultGradeObjects1.length = 0;
gdjs.LitraResultCode.GDResultGradeObjects2.length = 0;
gdjs.LitraResultCode.GDNewSprite3Objects1.length = 0;
gdjs.LitraResultCode.GDNewSprite3Objects2.length = 0;
gdjs.LitraResultCode.GDNewSprite4Objects1.length = 0;
gdjs.LitraResultCode.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['LitraResultCode'] = gdjs.LitraResultCode;
