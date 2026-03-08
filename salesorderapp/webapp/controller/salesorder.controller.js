sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("salesorderapp.controller.salesorder", {
        onInit() {
        },
        onSearchButtonPress() {
            var oTable = this.byId("idSalesOrderHeaderSetTable");
            var oBinding = oTable.getBinding("items");

            var sStatus = this.byId("idStatusInput").getValue().trim().toUpperCase();

            var aFilters = [];
            if(sStatus) {
                aFilters.push(new sap.ui.model.Filter("Gbstk", sap.ui.model.FilterOperator.Contains, sStatus));
            }
            oBinding.filter(aFilters);
        },
        onSalesOrderHeaderSetTableItemPress(oEvent) {
            var oItem = oEvent.getParameter("listItem");
            var sVbeln = oItem.getBindingContext().getProperty("Vbeln");

            this.getOwnerComponent().getRouter().navTo("Routesalesorderdetail", {
                Vbeln: sVbeln
            });
        },
        onCreateSalesOrderPress() {
            this.getOwnerComponent().getRouter().navTo("Routecreatesalesorder");
        }
    });
});