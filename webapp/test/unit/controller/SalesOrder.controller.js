/*global QUnit*/

sap.ui.define([
	"salesorderintel/controller/SalesOrder.controller"
], function (Controller) {
	"use strict";

	QUnit.module("SalesOrder Controller");

	QUnit.test("I should test the SalesOrder controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
