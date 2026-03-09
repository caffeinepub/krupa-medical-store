import Array "mo:core/Array";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Float "mo:core/Float";
import Runtime "mo:core/Runtime";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  // Medicine management
  type Medicine = {
    id : Nat;
    name : Text;
    category : Text;
    price : Float;
    description : Text;
    stock : Nat;
    imageUrl : Text;
  };

  module Medicine {
    public func compareByName(m1 : Medicine, m2 : Medicine) : Order.Order {
      Text.compare(m1.name, m2.name);
    };
  };

  var nextMedicineId = 1;
  let medicines = Map.empty<Nat, Medicine>();

  // Contact messages
  type ContactMessage = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
  };

  var nextContactId = 1;
  let contacts = Map.empty<Nat, ContactMessage>();

  // Prescriptions
  type Prescription = {
    id : Nat;
    patientName : Text;
    blob : Storage.ExternalBlob;
  };

  var nextPrescriptionId = 1;
  let prescriptions = Map.empty<Nat, Prescription>();

  // Medicine functions
  public shared ({ caller }) func addMedicine(
    name : Text,
    category : Text,
    price : Float,
    description : Text,
    stock : Nat,
    imageUrl : Text,
  ) : async Nat {
    if (name.isEmpty()) { Runtime.trap("Medicine name cannot be empty.") };
    let id = nextMedicineId;
    let medicine : Medicine = {
      id;
      name;
      category;
      price;
      description;
      stock;
      imageUrl;
    };
    medicines.add(id, medicine);
    nextMedicineId += 1;
    id;
  };

  public query ({ caller }) func getMedicines() : async [Medicine] {
    medicines.values().toArray().sort(Medicine.compareByName);
  };

  public query ({ caller }) func searchMedicines(keyword : Text) : async [Medicine] {
    let lowerKeyword = keyword.toLower();
    medicines.values().toArray().filter(
      func(med) { med.name.toLower().contains(#text lowerKeyword) }
    );
  };

  // Contact form
  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async Nat {
    let id = nextContactId;
    let contact : ContactMessage = {
      id;
      name;
      email;
      message;
    };
    contacts.add(id, contact);
    nextContactId += 1;
    id;
  };

  public query ({ caller }) func getContactMessages() : async [ContactMessage] {
    contacts.values().toArray();
  };

  // Prescription uploads
  public shared ({ caller }) func addPrescription(patientName : Text, blob : Storage.ExternalBlob) : async Nat {
    if (patientName.isEmpty()) {
      Runtime.trap("Patient name cannot be empty.")
    };
    let id = nextPrescriptionId;
    let prescription : Prescription = {
      id;
      patientName;
      blob;
    };
    prescriptions.add(id, prescription);
    nextPrescriptionId += 1;
    id;
  };

  public query ({ caller }) func getPrescriptions() : async [Prescription] {
    prescriptions.values().toArray();
  };

  public query ({ caller }) func getPrescription(id : Nat) : async ?Prescription {
    prescriptions.get(id);
  };
};
