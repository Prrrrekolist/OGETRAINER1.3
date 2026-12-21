gdjs.RusResultCode = {};
gdjs.RusResultCode.localVariables = [];
gdjs.RusResultCode.idToCallbackMap = new Map();
gdjs.RusResultCode.GDReturnToMenuObjects1= [];
gdjs.RusResultCode.GDReturnToMenuObjects2= [];
gdjs.RusResultCode.GDNewSpriteObjects1= [];
gdjs.RusResultCode.GDNewSpriteObjects2= [];
gdjs.RusResultCode.GDNewSprite2Objects1= [];
gdjs.RusResultCode.GDNewSprite2Objects2= [];
gdjs.RusResultCode.GDNewSprite3Objects1= [];
gdjs.RusResultCode.GDNewSprite3Objects2= [];
gdjs.RusResultCode.GDRUSRESULTObjects1= [];
gdjs.RusResultCode.GDRUSRESULTObjects2= [];
gdjs.RusResultCode.GDResultGradeObjects1= [];
gdjs.RusResultCode.GDResultGradeObjects2= [];
gdjs.RusResultCode.GDNewSprite4Objects1= [];
gdjs.RusResultCode.GDNewSprite4Objects2= [];


gdjs.RusResultCode.mapOfGDgdjs_9546RusResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.RusResultCode.GDNewSprite3Objects1});
gdjs.RusResultCode.mapOfGDgdjs_9546RusResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.RusResultCode.GDNewSprite3Objects1});
gdjs.RusResultCode.mapOfGDgdjs_9546RusResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.RusResultCode.GDNewSprite3Objects1});
gdjs.RusResultCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.RusResultCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("RUSRESULT"), gdjs.RusResultCode.GDRUSRESULTObjects1);
{for(var i = 0, len = gdjs.RusResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.RusResultCode.GDRUSRESULTObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDRUSRESULTObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2))) + " из " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1))) + " (" + gdjs.evtTools.common.toString(Math.round(100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)))) + "%)");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.RusResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.RusResultCode.mapOfGDgdjs_9546RusResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.RusResultCode.GDNewSpriteObjects1);
/* Reuse gdjs.RusResultCode.GDNewSprite3Objects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Меню", false);
}
{for(var i = 0, len = gdjs.RusResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1, false);
}
}
{for(var i = 0, len = gdjs.RusResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.RusResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.RusResultCode.mapOfGDgdjs_9546RusResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.RusResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.RusResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.RusResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.RusResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.RusResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.RusResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.RusResultCode.mapOfGDgdjs_9546RusResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs.RusResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.RusResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.RusResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.RusResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.RusResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)) >= 90);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.RusResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.RusResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Отлично!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)) >= 70);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)) < 90);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.RusResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.RusResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Хорошо!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)) >= 50);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)) < 70);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.RusResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.RusResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Неплохо, но есть куда расти");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)) < 50);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.RusResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.RusResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.RusResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Стоит повторить темы");
}
}
}

}


};

gdjs.RusResultCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.RusResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.RusResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.RusResultCode.GDNewSpriteObjects1.length = 0;
gdjs.RusResultCode.GDNewSpriteObjects2.length = 0;
gdjs.RusResultCode.GDNewSprite2Objects1.length = 0;
gdjs.RusResultCode.GDNewSprite2Objects2.length = 0;
gdjs.RusResultCode.GDNewSprite3Objects1.length = 0;
gdjs.RusResultCode.GDNewSprite3Objects2.length = 0;
gdjs.RusResultCode.GDRUSRESULTObjects1.length = 0;
gdjs.RusResultCode.GDRUSRESULTObjects2.length = 0;
gdjs.RusResultCode.GDResultGradeObjects1.length = 0;
gdjs.RusResultCode.GDResultGradeObjects2.length = 0;
gdjs.RusResultCode.GDNewSprite4Objects1.length = 0;
gdjs.RusResultCode.GDNewSprite4Objects2.length = 0;

gdjs.RusResultCode.eventsList0(runtimeScene);
gdjs.RusResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.RusResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.RusResultCode.GDNewSpriteObjects1.length = 0;
gdjs.RusResultCode.GDNewSpriteObjects2.length = 0;
gdjs.RusResultCode.GDNewSprite2Objects1.length = 0;
gdjs.RusResultCode.GDNewSprite2Objects2.length = 0;
gdjs.RusResultCode.GDNewSprite3Objects1.length = 0;
gdjs.RusResultCode.GDNewSprite3Objects2.length = 0;
gdjs.RusResultCode.GDRUSRESULTObjects1.length = 0;
gdjs.RusResultCode.GDRUSRESULTObjects2.length = 0;
gdjs.RusResultCode.GDResultGradeObjects1.length = 0;
gdjs.RusResultCode.GDResultGradeObjects2.length = 0;
gdjs.RusResultCode.GDNewSprite4Objects1.length = 0;
gdjs.RusResultCode.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['RusResultCode'] = gdjs.RusResultCode;
