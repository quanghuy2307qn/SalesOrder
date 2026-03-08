/*global QUnit*/

sap.ui.define([
	"salesorderapp/controller/salesorder.controller"
], function (Controller) {
	"use strict";

	QUnit.module("salesorder Controller");

	QUnit.test("I should test the salesorder controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
