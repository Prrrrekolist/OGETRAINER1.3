gdjs.BioResultCode = {};
gdjs.BioResultCode.localVariables = [];
gdjs.BioResultCode.idToCallbackMap = new Map();
gdjs.BioResultCode.GDReturnToMenuObjects1= [];
gdjs.BioResultCode.GDReturnToMenuObjects2= [];
gdjs.BioResultCode.GDNewSprite2Objects1= [];
gdjs.BioResultCode.GDNewSprite2Objects2= [];
gdjs.BioResultCode.GDMATHRESULTObjects1= [];
gdjs.BioResultCode.GDMATHRESULTObjects2= [];
gdjs.BioResultCode.GDResultGradeObjects1= [];
gdjs.BioResultCode.GDResultGradeObjects2= [];
gdjs.BioResultCode.GDNewSpriteObjects1= [];
gdjs.BioResultCode.GDNewSpriteObjects2= [];
gdjs.BioResultCode.GDNewSprite3Objects1= [];
gdjs.BioResultCode.GDNewSprite3Objects2= [];
gdjs.BioResultCode.GDNewSprite4Objects1= [];
gdjs.BioResultCode.GDNewSprite4Objects2= [];


gdjs.BioResultCode.mapOfGDgdjs_9546BioResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.BioResultCode.GDNewSprite3Objects1});
gdjs.BioResultCode.mapOfGDgdjs_9546BioResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.BioResultCode.GDNewSprite3Objects1});
gdjs.BioResultCode.mapOfGDgdjs_9546BioResultCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.BioResultCode.GDNewSprite3Objects1});
gdjs.BioResultCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MATHRESULT"), gdjs.BioResultCode.GDMATHRESULTObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.BioResultCode.GDNewSpriteObjects1);
{for(var i = 0, len = gdjs.BioResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.BioResultCode.GDMATHRESULTObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDMATHRESULTObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(12))) + " из " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11))) + " (" + gdjs.evtTools.common.toString(Math.round(100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(12)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11)))) + "%)");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.BioResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.BioResultCode.mapOfGDgdjs_9546BioResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.BioResultCode.GDNewSpriteObjects1);
/* Reuse gdjs.BioResultCode.GDNewSprite3Objects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Меню", false);
}
{for(var i = 0, len = gdjs.BioResultCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDNewSpriteObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "PEREHOD", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1, false);
}
}
{for(var i = 0, len = gdjs.BioResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 0.95, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.BioResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.BioResultCode.mapOfGDgdjs_9546BioResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.BioResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.BioResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.BioResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.BioResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.BioResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1.05, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.BioResultCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.BioResultCode.mapOfGDgdjs_9546BioResultCode_9546GDNewSprite3Objects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs.BioResultCode.GDNewSprite3Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ReturnToMenu"), gdjs.BioResultCode.GDReturnToMenuObjects1);
{for(var i = 0, len = gdjs.BioResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleXTween2("text_hover", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.BioResultCode.GDReturnToMenuObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDReturnToMenuObjects1[i].getBehavior("Tween").addObjectScaleYTween2("text_hover2", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, false);
}
}
{for(var i = 0, len = gdjs.BioResultCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDNewSprite3Objects1[i].getBehavior("Tween").addObjectScaleTween3("JOPA", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.1, false, true);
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(12)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11)) >= 90);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.BioResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.BioResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Отлично!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(12)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11)) >= 70);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(12)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11)) < 90);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.BioResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.BioResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Хорошо!");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(12)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11)) >= 50);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(12)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11)) < 70);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.BioResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.BioResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Неплохо, но есть куда расти");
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
{isConditionTrue_0 = (100 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(12)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11)) < 50);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultGrade"), gdjs.BioResultCode.GDResultGradeObjects1);
{for(var i = 0, len = gdjs.BioResultCode.GDResultGradeObjects1.length ;i < len;++i) {
    gdjs.BioResultCode.GDResultGradeObjects1[i].getBehavior("Text").setText("Стоит повторить темы");
}
}
}

}


};

gdjs.BioResultCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.BioResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.BioResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.BioResultCode.GDNewSprite2Objects1.length = 0;
gdjs.BioResultCode.GDNewSprite2Objects2.length = 0;
gdjs.BioResultCode.GDMATHRESULTObjects1.length = 0;
gdjs.BioResultCode.GDMATHRESULTObjects2.length = 0;
gdjs.BioResultCode.GDResultGradeObjects1.length = 0;
gdjs.BioResultCode.GDResultGradeObjects2.length = 0;
gdjs.BioResultCode.GDNewSpriteObjects1.length = 0;
gdjs.BioResultCode.GDNewSpriteObjects2.length = 0;
gdjs.BioResultCode.GDNewSprite3Objects1.length = 0;
gdjs.BioResultCode.GDNewSprite3Objects2.length = 0;
gdjs.BioResultCode.GDNewSprite4Objects1.length = 0;
gdjs.BioResultCode.GDNewSprite4Objects2.length = 0;

gdjs.BioResultCode.eventsList0(runtimeScene);
gdjs.BioResultCode.GDReturnToMenuObjects1.length = 0;
gdjs.BioResultCode.GDReturnToMenuObjects2.length = 0;
gdjs.BioResultCode.GDNewSprite2Objects1.length = 0;
gdjs.BioResultCode.GDNewSprite2Objects2.length = 0;
gdjs.BioResultCode.GDMATHRESULTObjects1.length = 0;
gdjs.BioResultCode.GDMATHRESULTObjects2.length = 0;
gdjs.BioResultCode.GDResultGradeObjects1.length = 0;
gdjs.BioResultCode.GDResultGradeObjects2.length = 0;
gdjs.BioResultCode.GDNewSpriteObjects1.length = 0;
gdjs.BioResultCode.GDNewSpriteObjects2.length = 0;
gdjs.BioResultCode.GDNewSprite3Objects1.length = 0;
gdjs.BioResultCode.GDNewSprite3Objects2.length = 0;
gdjs.BioResultCode.GDNewSprite4Objects1.length = 0;
gdjs.BioResultCode.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['BioResultCode'] = gdjs.BioResultCode;
