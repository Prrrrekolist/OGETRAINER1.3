gdjs.InfResultCode = {};
gdjs.InfResultCode.localVariables = [];
gdjs.InfResultCode.idToCallbackMap = new Map();
gdjs.InfResultCode.GDReturnToMenuObjects1= [];
gdjs.InfResultCode.GDReturnToMenuObjects2= [];
gdjs.InfResultCode.GDNewSpriteObjects1= [];
gdjs.InfResultCode.GDNewSpriteObjects2= [];
gdjs.InfResultCode.GDNewSprite2Objects1= [];
gdjs.InfResultCode.GDNewSprite2Objects2= [];
gdjs.InfResultCode.GDINFRESULTObjects1= [];
gdjs.InfResultCode.GDINFRESULTObjects2= [];
gdjs.InfResultCode.GDResultGradeObjects1= [];
gdjs.InfResultCode.GDResultGradeObjects2= [];
gdjs.InfResultCode.GDNewSprite3Objects1= [];
gdjs.InfResultCode.GDNewSprite3Objects2= [];
gdjs.InfResultCode.GDNewSprite4Objects1= [];
gdjs.InfResultCode.GDNewSprite4Objects2= [];


gdjs.InfResultCode.mapOfGDgdjs_9546InfResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.InfResultCode.GDNewSprite3Objects1});
gdjs.InfResultCode.mapOfGDgdjs_9546InfResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.InfResultCode.GDNewSprite3Objects1});
gdjs.InfResultCode.mapOfGDgdjs_9546InfResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.InfResultCode.GDNewSprite3Objects1});
gdjs.InfResultCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("INFRESULT"), gdjs.InfResultCode.GDINFRESULTObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.InfResultCode.GDNewSpriteObjects1);
{for(var i = 0, len = gdjs.InfResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.InfResultCode.GDINFRESULTObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDINFRESULTObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6))) + " из " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5))) + " (" + gdjs.evtTools.common.toString(Math.round(100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)))) + "%)");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.InfResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InfResultCode.mapOfGDgdjs_9546InfResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.InfResultCode.GDNewSpriteObjects1);
/* Reuse gdjs.InfResultCode.GDNewSprite3Objects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Меню", false);
}
{for(var i = 0, len = gdjs.InfResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1, false);
}
}
{for(var i = 0, len = gdjs.InfResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.InfResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InfResultCode.mapOfGDgdjs_9546InfResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.InfResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.InfResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.InfResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.InfResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.InfResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.InfResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InfResultCode.mapOfGDgdjs_9546InfResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs.InfResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.InfResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.InfResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.InfResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.InfResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)) >= 90);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.InfResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.InfResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Отлично!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)) >= 70);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)) < 90);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.InfResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.InfResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Хорошо!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)) >= 50);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)) < 70);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.InfResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.InfResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Неплохо, но есть куда расти");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)) < 50);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.InfResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.InfResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.InfResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Стоит повторить темы");
}
}
}

}


};

gdjs.InfResultCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.InfResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.InfResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.InfResultCode.GDNewSpriteObjects1.length = 0;
gdjs.InfResultCode.GDNewSpriteObjects2.length = 0;
gdjs.InfResultCode.GDNewSprite2Objects1.length = 0;
gdjs.InfResultCode.GDNewSprite2Objects2.length = 0;
gdjs.InfResultCode.GDINFRESULTObjects1.length = 0;
gdjs.InfResultCode.GDINFRESULTObjects2.length = 0;
gdjs.InfResultCode.GDResultGradeObjects1.length = 0;
gdjs.InfResultCode.GDResultGradeObjects2.length = 0;
gdjs.InfResultCode.GDNewSprite3Objects1.length = 0;
gdjs.InfResultCode.GDNewSprite3Objects2.length = 0;
gdjs.InfResultCode.GDNewSprite4Objects1.length = 0;
gdjs.InfResultCode.GDNewSprite4Objects2.length = 0;

gdjs.InfResultCode.eventsList0(runtimeScene);
gdjs.InfResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.InfResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.InfResultCode.GDNewSpriteObjects1.length = 0;
gdjs.InfResultCode.GDNewSpriteObjects2.length = 0;
gdjs.InfResultCode.GDNewSprite2Objects1.length = 0;
gdjs.InfResultCode.GDNewSprite2Objects2.length = 0;
gdjs.InfResultCode.GDINFRESULTObjects1.length = 0;
gdjs.InfResultCode.GDINFRESULTObjects2.length = 0;
gdjs.InfResultCode.GDResultGradeObjects1.length = 0;
gdjs.InfResultCode.GDResultGradeObjects2.length = 0;
gdjs.InfResultCode.GDNewSprite3Objects1.length = 0;
gdjs.InfResultCode.GDNewSprite3Objects2.length = 0;
gdjs.InfResultCode.GDNewSprite4Objects1.length = 0;
gdjs.InfResultCode.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['InfResultCode'] = gdjs.InfResultCode;
