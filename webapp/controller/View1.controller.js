sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
], (Controller,UIComponent,MessageToast,MessageBox) => {
    "use strict";

    return Controller.extend("ntt.loginpage.controller.View1", {
        // onInit: function () {
            
        // } ,
        onRegister:function(){
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("View2" );
                    
        },
        onLogin: function () {
            var oView = this.getView();
            var oModel = this.getOwnerComponent().getModel("loginUsers");
        
            if (!oModel) {
                sap.m.MessageBox.error("Login data is not available.");
                return;
            }
        
            var aUsers = oModel.getProperty("/loginData/0/users") || [];
        
            // Get input values
            var sUsernameOrEmail = oView.byId("I_EmailOrName").getValue().trim();
            var sPassword = oView.byId("I_Password").getValue().trim();
        
            if (!sUsernameOrEmail || !sPassword) {
                MessageBox.error("Please enter both username/email and password.");
                return;
            }
        
            // Find user
            var oUser = aUsers.find(user =>
                user.name === sUsernameOrEmail || user.email === sUsernameOrEmail
            );
        
            if (!oUser) {
                MessageBox.error("User not found. Please register.");
                return;
            }
        
            // Validate password
            if (oUser.password !== sPassword) {
                MessageBox.error("Incorrect password.");
                return;
            }
        
            MessageBox.success("Welcome " + oUser.name + "!", {
                onClose: function () {
                    window.open("https://sapui5.hana.ondemand.com/", "_blank");
                }

            });
            this.byId("I_EmailOrName").setValue();
            this.byId("I_Password").setValue();
        }
        
    });
});