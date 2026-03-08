sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function(
	Controller,
	Filter,
	FilterOperator
) {
	"use strict";

	return Controller.extend("salesorderapp.controller.createsalesorder", {
		// Auart Value Help
        onValueHelpRequestAuart: function() {
			if(!this._oAuartVH){
				this._oAuartVH = sap.ui.xmlfragment("salesorderapp.fragment.DocTypeVH", this);
				this.getView().addDependent(this._oAuartVH);
			};
			this._oAuartVH.open();
		},
		onDocTypeSetSelectDialogSearch: function(oEvent) {
			var sValue = oEvent.getParameter("value");
			var oFilter = new Filter({
				filters: [
					new Filter("Auart", FilterOperator.Contains, sValue),
					new Filter("Bezei", FilterOperator.Contains, sValue)],
				and: false
			});
			var oBinding = oEvent.getSource().getBinding("items");
			oBinding.filter([oFilter]);
		},
		onDocTypeSetSelectDialogConfirm: function(oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if(oSelectedItem){
				this.byId("idAuartInput").setValue(oSelectedItem.getTitle());
			}
		},

		// Vtweg Value Help
		onValueHelpRequestVtweg: function() {
			if(!this._oVtwegVH){
				this._oVtwegVH = sap.ui.xmlfragment("salesorderapp.fragment.DistChanVH", this);
				this.getView().addDependent(this._oVtwegVH);
			};
			this._oVtwegVH.open();
		},
		onDistChannelSetSelectDialogSearch: function(oEvent) {
			var sValue = oEvent.getParameter("value");
			var oFilter = new Filter({
				filters: [
					new Filter("Vtweg", FilterOperator.Contains, sValue),
					new Filter("Vtext", FilterOperator.Contains, sValue)],
				and: false
			});
			var oBinding = oEvent.getSource().getBinding("items");
			oBinding.filter([oFilter]);
		},
		onDistChannelSetSelectDialogConfirm: function(oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if(oSelectedItem){
				this.byId("idVtwegInput").setValue(oSelectedItem.getTitle());
			}
		},

		// Vkorg Value Help
		onValueHelpRequestVkorg: function() {
			if(!this._oVkorgVH){
				this._oVkorgVH = sap.ui.xmlfragment("salesorderapp.fragment.SalesOrgVH", this);
				this.getView().addDependent(this._oVkorgVH);
			};
			this._oVkorgVH.open();
		},
		onSalesOrgSetSelectDialogSearch: function(oEvent) {
			var sValue = oEvent.getParameter("value");
			var oFilter = new Filter({
				filters: [
					new Filter("Vkorg", FilterOperator.Contains, sValue),
					new Filter("Vtext", FilterOperator.Contains, sValue)],
				and: false
			});
			var oBinding = oEvent.getSource().getBinding("items");
			oBinding.filter([oFilter]);
		},
		onSalesOrgSetSelectDialogConfirm: function(oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if(oSelectedItem){
				this.byId("idVkorgInput").setValue(oSelectedItem.getTitle());
			}
		},
		// Spart Value Help
		onValueHelpRequestSpart: function() {
			if(!this._oSpartVH){
				this._oSpartVH = sap.ui.xmlfragment("salesorderapp.fragment.DivisionVH", this);
				this.getView().addDependent(this._oSpartVH);
			};
			this._oSpartVH.open();
		},
		onDivisionSetSelectDialogSearch: function(oEvent) {
			var sValue = oEvent.getParameter("value");
			var oFilter = new Filter({
				filters: [
					new Filter("Spart", FilterOperator.Contains, sValue),
					new Filter("Vtext", FilterOperator.Contains, sValue)],
				and: false
			});
			var oBinding = oEvent.getSource().getBinding("items");
			oBinding.filter([oFilter]);
		},
		onDivisionSetSelectDialogConfirm: function(oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if(oSelectedItem){
				this.byId("idSpartInput").setValue(oSelectedItem.getTitle());
			}
		},

		// Customer Value Help
		onValueHelpRequestCustomer: function() {
			if(!this._oCustomerVH){
				this._oCustomerVH = sap.ui.xmlfragment("salesorderapp.fragment.CustomerVH", this);
				this.getView().addDependent(this._oCustomerVH);
			};
			this._oCustomerVH.open();
		},

		onCustomerSetSelectDialogSearch: function(oEvent) {
			var sValue = oEvent.getParameter("value");
			var oFilter = new Filter({
				filters: [
					new Filter("Partner", FilterOperator.Contains, sValue),
					new Filter("McName1", FilterOperator.Contains, sValue)],
				and: false
			});
			var oBinding = oEvent.getSource().getBinding("items");
			oBinding.filter([oFilter]);
		},
		onCustomerSetSelectDialogConfirm: function(oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if(oSelectedItem){
				this.byId("idCustomerInput").setValue(oSelectedItem.getTitle());
			}
		},
		
		// Material Value Help
		onValueHelpRequestMaterial: function() {
			if(!this._oMaterialVH){
				this._oMaterialVH = sap.ui.xmlfragment("salesorderapp.fragment.MaterialVH", this);
				this.getView().addDependent(this._oMaterialVH);
			};
			this._oMaterialVH.open();
		},
		onMaterialSetSelectDialogSearch: function(oEvent) {
			var sValue = oEvent.getParameter("value");
			var oFilter = new Filter({
				filters: [
					new Filter("Matnr", FilterOperator.Contains, sValue),
					new Filter("Maktg", FilterOperator.Contains, sValue)],
				and: false
			});
			var oBinding = oEvent.getSource().getBinding("items");
			oBinding.filter([oFilter]);
		},
		onMaterialSetSelectDialogConfirm: function(oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if(oSelectedItem){
				this.byId("idMaterialInput").setValue(oSelectedItem.getTitle());
			}
		},


		// Navigation Back to Sales Order List
		onNavBack: function() {
			this.getOwnerComponent().getRouter().navTo("Routesalesorder");
		}

	});
});