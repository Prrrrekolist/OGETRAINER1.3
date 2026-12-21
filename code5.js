gdjs.MathResultCode = {};
gdjs.MathResultCode.localVariables = [];
gdjs.MathResultCode.idToCallbackMap = new Map();
gdjs.MathResultCode.GDReturnToMenuObjects1= [];
gdjs.MathResultCode.GDReturnToMenuObjects2= [];
gdjs.MathResultCode.GDNewSprite2Objects1= [];
gdjs.MathResultCode.GDNewSprite2Objects2= [];
gdjs.MathResultCode.GDMATHRESULTObjects1= [];
gdjs.MathResultCode.GDMATHRESULTObjects2= [];
gdjs.MathResultCode.GDResultGradeObjects1= [];
gdjs.MathResultCode.GDResultGradeObjects2= [];
gdjs.MathResultCode.GDNewSpriteObjects1= [];
gdjs.MathResultCode.GDNewSpriteObjects2= [];
gdjs.MathResultCode.GDNewSprite3Objects1= [];
gdjs.MathResultCode.GDNewSprite3Objects2= [];
gdjs.MathResultCode.GDNewSprite4Objects1= [];
gdjs.MathResultCode.GDNewSprite4Objects2= [];


gdjs.MathResultCode.mapOfGDgdjs_9546MathResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.MathResultCode.GDNewSprite3Objects1});
gdjs.MathResultCode.mapOfGDgdjs_9546MathResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.MathResultCode.GDNewSprite3Objects1});
gdjs.MathResultCode.mapOfGDgdjs_9546MathResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.MathResultCode.GDNewSprite3Objects1});
gdjs.MathResultCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MATHRESULT"), gdjs.MathResultCode.GDMATHRESULTObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.MathResultCode.GDNewSpriteObjects1);
{for(var i = 0, len = gdjs.MathResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.MathResultCode.GDMATHRESULTObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDMATHRESULTObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4))) + " из " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3))) + " (" + gdjs.evtTools.common.toString(Math.round(100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)))) + "%)");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.MathResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MathResultCode.mapOfGDgdjs_9546MathResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.MathResultCode.GDNewSpriteObjects1);
/* Reuse gdjs.MathResultCode.GDNewSprite3Objects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Меню", false);
}
{for(var i = 0, len = gdjs.MathResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1, false);
}
}
{for(var i = 0, len = gdjs.MathResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.MathResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MathResultCode.mapOfGDgdjs_9546MathResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.MathResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.MathResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.MathResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.MathResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.MathResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.MathResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MathResultCode.mapOfGDgdjs_9546MathResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs.MathResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.MathResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.MathResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.MathResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.MathResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)) >= 90);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.MathResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.MathResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Отлично!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)) >= 70);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)) < 90);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.MathResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.MathResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Хорошо!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)) >= 50);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)) < 70);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.MathResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.MathResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Неплохо, но есть куда расти");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)) < 50);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.MathResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.MathResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.MathResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Стоит повторить темы");
}
}
}

}


};

gdjs.MathResultCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MathResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.MathResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.MathResultCode.GDNewSprite2Objects1.length = 0;
gdjs.MathResultCode.GDNewSprite2Objects2.length = 0;
gdjs.MathResultCode.GDMATHRESULTObjects1.length = 0;
gdjs.MathResultCode.GDMATHRESULTObjects2.length = 0;
gdjs.MathResultCode.GDResultGradeObjects1.length = 0;
gdjs.MathResultCode.GDResultGradeObjects2.length = 0;
gdjs.MathResultCode.GDNewSpriteObjects1.length = 0;
gdjs.MathResultCode.GDNewSpriteObjects2.length = 0;
gdjs.MathResultCode.GDNewSprite3Objects1.length = 0;
gdjs.MathResultCode.GDNewSprite3Objects2.length = 0;
gdjs.MathResultCode.GDNewSprite4Objects1.length = 0;
gdjs.MathResultCode.GDNewSprite4Objects2.length = 0;

gdjs.MathResultCode.eventsList0(runtimeScene);
gdjs.MathResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.MathResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.MathResultCode.GDNewSprite2Objects1.length = 0;
gdjs.MathResultCode.GDNewSprite2Objects2.length = 0;
gdjs.MathResultCode.GDMATHRESULTObjects1.length = 0;
gdjs.MathResultCode.GDMATHRESULTObjects2.length = 0;
gdjs.MathResultCode.GDResultGradeObjects1.length = 0;
gdjs.MathResultCode.GDResultGradeObjects2.length = 0;
gdjs.MathResultCode.GDNewSpriteObjects1.length = 0;
gdjs.MathResultCode.GDNewSpriteObjects2.length = 0;
gdjs.MathResultCode.GDNewSprite3Objects1.length = 0;
gdjs.MathResultCode.GDNewSprite3Objects2.length = 0;
gdjs.MathResultCode.GDNewSprite4Objects1.length = 0;
gdjs.MathResultCode.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['MathResultCode'] = gdjs.MathResultCode;
