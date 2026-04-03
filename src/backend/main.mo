import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type CategoryId = Nat;
  type InquiryId = Nat;

  type Category = {
    name : Text;
    description : Text;
    tagline : Text;
  };

  type Inquiry = {
    name : Text;
    phone : Text;
    message : Text;
    interestedIn : Text;
  };

  module Category {
    public func compare(category1 : Category, category2 : Category) : Order.Order {
      Text.compare(category1.name, category2.name);
    };
  };

  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      Text.compare(inquiry1.name, inquiry2.name);
    };
  };

  var lastInquiryId = 0;
  var lastCategoryId = 0;
  var dailyVisitorCount = 0;

  let categories = Map.empty<CategoryId, Category>();
  let inquiries = Map.empty<InquiryId, Inquiry>();

  public query ({ caller }) func getAllCategories() : async [Category] {
    categories.values().toArray().sort();
  };

  public shared ({ caller }) func submitInquiry(inquiry : Inquiry) : async InquiryId {
    let id = lastInquiryId;
    inquiries.add(id, inquiry);
    lastInquiryId += 1;
    id;
  };

  public shared ({ caller }) func addCategory(category : Category) : async CategoryId {
    let id = lastCategoryId;
    categories.add(id, category);
    lastCategoryId += 1;
    id;
  };

  public shared ({ caller }) func incrementVisitorCount() : async Nat {
    dailyVisitorCount += 1;
    dailyVisitorCount;
  };

  public query ({ caller }) func getVisitorCount() : async Nat {
    dailyVisitorCount;
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray().sort();
  };

  public query ({ caller }) func getCategoryById(id : CategoryId) : async Category {
    switch (categories.get(id)) {
      case (null) { Runtime.trap("Category not found") };
      case (?category) { category };
    };
  };
};
