sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/m/MessageBox"
], (Controller,UIComponent,MessageBox) => {
    "use strict";

    return Controller.extend("ntt.loginpage.controller.View2", {
        // onInit: function () {
            
        // } ,
        onBack:function(){
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("View1" );
                    
        },
        onSubmit: function () {
            var oView = this.getView();
            var oModel = this.getOwnerComponent().getModel("loginUsers"); // Get the model
        
            // Ensure the model exists
            if (!oModel) {
                sap.m.MessageBox.error("Error retrieving user model.");
                return;
            }
        
            // Get input values
            var sNewName = oView.byId("I_Name").getValue().trim();
            var sNewEmail = oView.byId("I_Email").getValue().trim();
            var sNewPassword = oView.byId("I_Psw").getValue().trim();
        
            if (!sNewName || !sNewEmail || !sNewPassword) {
                sap.m.MessageBox.error("Please fill all mandatory fields.");
                return;
            }
        
            // Get the existing users array from the model
            var aUsers = oModel.getProperty("/loginData/0/users") || [];
        
            // Check if the user already exists
            var oExistingUser = aUsers.find(user => user.name === sNewName || user.email === sNewEmail);
            if (oExistingUser) {
                sap.m.MessageBox.error("User already exists. Please log in.");
                return;
            }
        
            // Add the new user
            aUsers.push({
                name: sNewName,
                email: sNewEmail,
                password: sNewPassword
            });
        
            // Update the model with the new user
            oModel.setProperty("/loginData/0/users", aUsers);
            this.byId("I_Name").setValue();
            this.byId("I_LastName").setValue();
            this.byId("I_FatherName").setValue();
            this.byId("I_MotherName").setValue();
            this.byId("I_Email").setValue();
            this.byId("datePicker").setValue();
            // this.byId("R_Male").setValue();
            // this.byId("R_Female").setValue();
            this.byId("I_Psw").setValue();
            this.byId("T_Address").setValue();
        
            sap.m.MessageToast.show("Registration Successful!");

        
            // Navigate back to login page
            // this.getOwnerComponent().getRouter().navTo("View1");
        }
        
        


    });
});