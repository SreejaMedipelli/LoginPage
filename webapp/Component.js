sap.ui.define([
    "sap/ui/core/UIComponent",
    "ntt/loginpage/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models,JSONModel) => {
    "use strict";

    return UIComponent.extend("ntt.loginpage.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            var oUserModel = new JSONModel({
                loginData: [{
                    users: [
                        { name: "Sreeja", password: "Vedu@1604", email: "sreeja@gmail.com" },
                        { name: "Vayu", password: "Vayu@12345", email: "vayu@gmail.com" }
                    ]
                }]
            });

             // Set model globally
             this.setModel(oUserModel, "loginUsers");

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});