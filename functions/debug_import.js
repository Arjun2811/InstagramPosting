const admin = require("firebase-admin");
const firestoreModule = require("firebase-admin/firestore");

console.log("admin.firestore:", typeof admin.firestore);
console.log("admin.firestore.FieldValue:", admin.firestore ? admin.firestore.FieldValue : "undefined");
console.log("firestoreModule:", typeof firestoreModule);
console.log("firestoreModule.FieldValue:", firestoreModule.FieldValue);
