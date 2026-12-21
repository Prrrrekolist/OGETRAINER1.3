gdjs.ObchResultCode = {};
gdjs.ObchResultCode.localVariables = [];
gdjs.ObchResultCode.idToCallbackMap = new Map();
gdjs.ObchResultCode.GDReturnToMenuObjects1= [];
gdjs.ObchResultCode.GDReturnToMenuObjects2= [];
gdjs.ObchResultCode.GDNewSprite2Objects1= [];
gdjs.ObchResultCode.GDNewSprite2Objects2= [];
gdjs.ObchResultCode.GDMATHRESULTObjects1= [];
gdjs.ObchResultCode.GDMATHRESULTObjects2= [];
gdjs.ObchResultCode.GDResultGradeObjects1= [];
gdjs.ObchResultCode.GDResultGradeObjects2= [];
gdjs.ObchResultCode.GDNewSpriteObjects1= [];
gdjs.ObchResultCode.GDNewSpriteObjects2= [];
gdjs.ObchResultCode.GDNewSprite3Objects1= [];
gdjs.ObchResultCode.GDNewSprite3Objects2= [];
gdjs.ObchResultCode.GDNewSprite4Objects1= [];
gdjs.ObchResultCode.GDNewSprite4Objects2= [];


gdjs.ObchResultCode.mapOfGDgdjs_9546ObchResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.ObchResultCode.GDNewSprite3Objects1});
gdjs.ObchResultCode.mapOfGDgdjs_9546ObchResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.ObchResultCode.GDNewSprite3Objects1});
gdjs.ObchResultCode.mapOfGDgdjs_9546ObchResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.ObchResultCode.GDNewSprite3Objects1});
gdjs.ObchResultCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MATHRESULT"), gdjs.ObchResultCode.GDMATHRESULTObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.ObchResultCode.GDNewSpriteObjects1);
{for(var i = 0, len = gdjs.ObchResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.ObchResultCode.GDMATHRESULTObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDMATHRESULTObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8))) + " из " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7))) + " (" + gdjs.evtTools.common.toString(Math.round(100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7)))) + "%)");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.ObchResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ObchResultCode.mapOfGDgdjs_9546ObchResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.ObchResultCode.GDNewSpriteObjects1);
/* Reuse gdjs.ObchResultCode.GDNewSprite3Objects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Меню", false);
}
{for(var i = 0, len = gdjs.ObchResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1, false);
}
}
{for(var i = 0, len = gdjs.ObchResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.ObchResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ObchResultCode.mapOfGDgdjs_9546ObchResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.ObchResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.ObchResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.ObchResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.ObchResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.ObchResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.ObchResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ObchResultCode.mapOfGDgdjs_9546ObchResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs.ObchResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.ObchResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.ObchResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.ObchResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.ObchResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7)) >= 90);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.ObchResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.ObchResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Отлично!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7)) >= 70);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7)) < 90);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.ObchResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.ObchResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Хорошо!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7)) >= 50);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7)) < 70);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.ObchResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.ObchResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Неплохо, но есть куда расти");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7)) < 50);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.ObchResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.ObchResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.ObchResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Стоит повторить темы");
}
}
}

}


};

gdjs.ObchResultCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ObchResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.ObchResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.ObchResultCode.GDNewSprite2Objects1.length = 0;
gdjs.ObchResultCode.GDNewSprite2Objects2.length = 0;
gdjs.ObchResultCode.GDMATHRESULTObjects1.length = 0;
gdjs.ObchResultCode.GDMATHRESULTObjects2.length = 0;
gdjs.ObchResultCode.GDResultGradeObjects1.length = 0;
gdjs.ObchResultCode.GDResultGradeObjects2.length = 0;
gdjs.ObchResultCode.GDNewSpriteObjects1.length = 0;
gdjs.ObchResultCode.GDNewSpriteObjects2.length = 0;
gdjs.ObchResultCode.GDNewSprite3Objects1.length = 0;
gdjs.ObchResultCode.GDNewSprite3Objects2.length = 0;
gdjs.ObchResultCode.GDNewSprite4Objects1.length = 0;
gdjs.ObchResultCode.GDNewSprite4Objects2.length = 0;

gdjs.ObchResultCode.eventsList0(runtimeScene);
gdjs.ObchResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.ObchResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.ObchResultCode.GDNewSprite2Objects1.length = 0;
gdjs.ObchResultCode.GDNewSprite2Objects2.length = 0;
gdjs.ObchResultCode.GDMATHRESULTObjects1.length = 0;
gdjs.ObchResultCode.GDMATHRESULTObjects2.length = 0;
gdjs.ObchResultCode.GDResultGradeObjects1.length = 0;
gdjs.ObchResultCode.GDResultGradeObjects2.length = 0;
gdjs.ObchResultCode.GDNewSpriteObjects1.length = 0;
gdjs.ObchResultCode.GDNewSpriteObjects2.length = 0;
gdjs.ObchResultCode.GDNewSprite3Objects1.length = 0;
gdjs.ObchResultCode.GDNewSprite3Objects2.length = 0;
gdjs.ObchResultCode.GDNewSprite4Objects1.length = 0;
gdjs.ObchResultCode.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['ObchResultCode'] = gdjs.ObchResultCode;
