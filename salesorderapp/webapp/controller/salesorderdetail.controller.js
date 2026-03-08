sap.ui.define([
	"sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
], function(
	Controller,History
) {
	"use strict";

	return Controller.extend("salesorderapp.controller.salesorderdetail", {
        /**
         * @override
         * @returns {void|undefined}
         */
        onInit: function() {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("Routesalesorderdetail").attachPatternMatched(this._onRouteMatched, this);
        },
        _onRouteMatched: function(oEvent) {
            var sVbeln = oEvent.getParameter("arguments").Vbeln;
            var sPath = "/SalesOrderHeaderSet('" + sVbeln + "')";
            this.getView().bindElement({path: sPath});
        },
        onNavBack: function() {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();
            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("Routesalesorder", {}, true);
            } 
        }
	});
});