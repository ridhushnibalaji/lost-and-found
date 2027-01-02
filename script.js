// lists for the dropdowns and checkboxes, change these to add more options
const categories = ["Water Bottle", "Electronics", "Clothing", "Bag / Backpack", "Keys", "Wallet / ID", "Jewelry", "School Supplies", "Sports Gear", "Other"];
const colors = ["Black", "White", "Gray", "Red", "Blue", "Green", "Yellow", "Orange", "Pink", "Purple", "Brown", "Silver", "Gold", "Multicolor"];
const places = ["Cafeteria", "Library", "Main Gym", "Football Stadium", "Hallways", "Classroom", "Auditorium", "Locker Rooms", "Parking Lot", "Bus Loop", "Courtyard", "Band Hall"];

// sample items so the site isnt empty the first time you open it
const sampleItems = [
  {id: 1, name: "AirPods Pro case", category: "Electronics", color: "White", place: "Library", date: "2026-12-14", tags: ["airpods", "earbuds", "apple", "qr code"], details: "Left earbud has a small scratch, case has a dent on the back near the hinge", photo: "photos/airpods.jpg", status: "available"},
  {id: 2, name: "Leather backpack purse", category: "Bag / Backpack", color: "Brown", place: "Cafeteria", date: "2026-12-10", tags: ["purse", "leather", "backpack", "tan"], details: "Has a hair tie and a pack of gum in the front pocket, one strap is longer than the other", photo: "photos/bag.jpg", status: "available"},
  {id: 3, name: "Baseball cap", category: "Clothing", color: "Green", place: "Football Stadium", date: "2026-12-05", tags: ["hat", "cap", "modal", "olive"], details: "Back strap is set to the tightest notch, small sweat stain inside the band", photo: "photos/cap.jpg", status: "available" },
  {id: 4, name: "Wireless earbuds with cable", category: "Electronics", color: "White", place: "Bus Loop", date: "2026-12-11", tags: ["earbuds", "charger", "usb", "case"], details: "Earbuds are black inside the white case, cable has a velcro tie", photo: "photos/earbuds.jpg", status: "available"},
  {id: 5, name: "Bunny handheld fan", category: "Electronics", color: "White", place: "Main Gym", date: "2026-12-03", tags: ["fan", "bunny", "rabbit", "mini fan"], details: "Has 3 speed settings, one of the bunny ears is slightly bent", photo: "photos/fan.jpg", status: "available" },
  {id: 6, name: "Two fidget spinners", category: "Other", color: "Multicolor", place: "Classroom", date: "2026-12-09", tags: ["fidget spinner", "toy", "orange", "white"], details: "The orange one has a logo printed in the middle, the white one is blank", photo: "photos/fidgets.jpg", status: "available"},
  {id: 7, name: "Glasses", category: "Other", color: "Purple", place: "Library", date: "2026-12-12", tags: ["glasses", "eyeglasses", "frames", "maroon"], details: "Prescription lenses, no case, frame is dark purple on the outside and red on the inside", photo: "photos/glasses.jpg", status: "available"},
  {id: 8, name: "Running gloves", category: "Clothing", color: "Black", place: "Football Stadium", date: "2026-12-08", tags: ["gloves", "winter", "running", "touchscreen"], details: "Grip lines on the palms, small white arrow logo on the back of the left glove", photo: "photos/gloves.jpg", status: "available"},
  {id: 9, name: "Bike helmet", category: "Sports Gear", color: "Pink", place: "Parking Lot", date: "2026-12-02", tags: ["helmet", "razor", "bike", "scooter"], details: "Inside padding is gray, chin strap buckle is black and a little scratched", photo: "photos/helmet.jpg", status: "available"},
  {id: 10, name: "Hoodie", category: "Clothing", color: "Gray", place: "Hallways", date: "2026-12-15", tags: ["hoodie", "sweatshirt", "charcoal"], details: "Red logo on the chest, size medium, has a receipt in the front pocket", photo: "photos/hoodie.jpg", status: "available"},
  {id: 11, name: "iPad with keyboard case", category: "Electronics", color: "Blue", place: "Classroom", date: "2026-12-16", tags: ["ipad", "tablet", "keyboard", "case"], details: "Dark navy keyboard case, orange pencil holder, lock screen is a picture of a dog", photo: "photos/ipad1.jpg", status: "available"},
  {id: 12, name: "iPad with keyboard case", category: "Electronics", color: "Blue", place: "Library", date: "2026-12-17", tags: ["ipad", "tablet", "keyboard", "case"], details: "Lighter blue keyboard case, orange pencil holder, small crack in the bottom left corner of the screen", photo: "photos/ipad2.jpg", status: "available"},
  {id: 13, name: "Apple Pencil", category: "Electronics", color: "White", place: "Auditorium", date: "2026-12-07", tags: ["apple pencil", "stylus", "pencil", "ipad"], details: "Tip is worn down, tiny bite marks near the flat side", photo: "photos/ipencil.jpg", status: "available"},
  {id: 14, name: "iPhone in wallet case", category: "Electronics", color: "Brown", place: "Cafeteria", date: "2026-12-18", tags: ["iphone", "phone", "wallet case", "leather"], details: "Student ID and a gift card are in the card slot, gold ring holder on the back", photo: "photos/iphone.jpg", status: "available" },
  {id: 15, name: "Striped lunch bag", category: "Bag / Backpack", color: "Black", place: "Cafeteria", date: "2026-12-04", tags: ["lunch bag", "lunchbox", "stripes", "cooler"], details: "Black and white stripes, gold zipper, had an empty water bottle and a fork inside", photo: "photos/lunchbag.jpg", status: "available"},
  {id: 16, name: "Portable charger", category: "Electronics", color: "Black", place: "Bus Loop", date: "2026-12-06", tags: ["power bank", "charger", "battery", "portable"], details: "Company logo printed in white on the front, USB-C port on the side", photo: "photos/powerbank.jpg", status: "available"},
  {id: 17, name: "Hiking backpack", category: "Bag / Backpack", color: "Gray", place: "Locker Rooms", date: "2026-12-13", tags: ["backpack", "high sierra", "bag", "school bag"], details: "Red zipper on the top pocket, has a math binder and a calculator inside", photo: "photos/schoolbag.jpg", status: "available"},
  {id: 18, name: "Combat boots", category: "Clothing", color: "Black", place: "Locker Rooms", date: "2026-12-01", tags: ["boots", "shoes", "lace up", "leather"], details: "Women's size 7, white stitching around the soles, pull tabs on the back", photo: "photos/shoes1.jpg", status: "available"},
  {id: 19, name: "New Balance sneakers", category: "Clothing", color: "Red", place: "Main Gym", date: "2026-12-09", tags: ["shoes", "sneakers", "new balance", "suede"], details: "Rust red suede with white laces, size 9, insoles are a little worn", photo: "photos/shoes2.jpg", status: "available"},
  {id: 20, name: "Water bottle", category: "Water Bottle", color: "Blue", place: "Courtyard", date: "2026-12-11", tags: ["water bottle", "metal", "insulated", "teal"], details: "Teal with a white logo, spout lid, small dent near the bottom", photo: "photos/waterbottle.jpg", status: "available"}
];

// everything is saved in localStorage for now
// hopefully, will move this to a real database later so it works across devices.
function getItems() {
  let saved = localStorage.getItem("chsDemoItems");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("chsDemoItems", JSON.stringify(sampleItems));
  return sampleItems;
}

function saveItems(items) {
  localStorage.setItem("chsDemoItems", JSON.stringify(items));
}

function getClaims() {
  let saved = localStorage.getItem("chsDemoClaims");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function saveClaims(claims) {
  localStorage.setItem("chsDemoClaims", JSON.stringify(claims));
}

// makes text safe to put on the page so people cant type html into the forms
function findItem(items, id) {
  for (let i = 0; i < items.length; i++) {
    if (items[i].id === id) {
      return items[i];
    }
  }
  return null;
}

function findClaim(claims, code) {
  for (let i = 0; i < claims.length; i++) {
    if (claims[i].code === code) {
      return claims[i];
    }
  }
  return null;
}

function clean(text) {
  let div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// fills in the dropdowns and checkboxes from the lists at the top
function fillSelect(id, list) {
  let select = document.getElementById(id);
  if (!select) {
    return;
  }
  select.innerHTML = '<option value="">Choose</option>';
  for (let i = 0; i < list.length; i++) {
    select.innerHTML += '<option value="' + list[i] + '">' + list[i] + '</option>';
  }
}

function fillChecks(id, list) {
  let box = document.getElementById(id);
  if (!box) {
    return;
  }
  for (let i = 0; i < list.length; i++) {
    box.innerHTML += '<label><input type="checkbox" value="' + list[i] + '"> ' + list[i] + '</label>';
  }
}

function photoHtml(item) {
  if (item.photo) {
    return '<img src="' + item.photo + '" alt="item photo">';
  }
  return '<div class="nophoto">No photo</div>';
}

function tagsHtml(tags) {
  let html = "";
  for (let i = 0; i < tags.length; i++) {
    html += '<span class="tag">' + clean(tags[i]) + '</span>';
  }
  return html;
}

// claim codes look like CHS-1234
function makeCode() {
  return "CHS-" + Math.floor(1000 + Math.random() * 9000);
}

// matching for lost items, category counts the most, then color and place
// plus a point for every word in the description that matches the item
function scoreItem(item, desc, category, color, checkedPlaces) {
  let score = 0;
  if (item.category === category) {
    score += 3;
  }
  if (item.color === color) {
    score += 2;
  }
  if (checkedPlaces.includes(item.place)) {
    score += 2;
  }

  let words = desc.toLowerCase().split(" ");
  let itemWords = (item.name + " " + item.tags.join(" ")).toLowerCase();
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > 2 && itemWords.includes(words[i])) {
      score += 1;
    }
  }
  return score;
}

fillSelect("lostCategory", categories);
fillSelect("lostColor", colors);
fillChecks("lostPlaces", places);
fillSelect("foundCategory", categories);
fillSelect("foundColor", colors);
fillSelect("foundPlace", places);

// search form, only shows items that are still available and were found after the day you lost it
let lostForm = document.getElementById("lostForm");
if (lostForm) {
  lostForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let desc = document.getElementById("lostDesc").value;
    let category = document.getElementById("lostCategory").value;
    let color = document.getElementById("lostColor").value;
    let lostDate = document.getElementById("lostDate").value;
    let checkedPlaces = [];
    let boxes = document.querySelectorAll("#lostPlaces input:checked");
    for (let i = 0; i < boxes.length; i++) {
      checkedPlaces.push(boxes[i].value);
    }

    let items = getItems();
    let matches = [];
    for (let i = 0; i < items.length; i++) {
      let item = items[i];
      if (item.status !== "available") {
        continue;
      }
      if (lostDate && item.date < lostDate) {
        continue;
      }
      let score = scoreItem(item, desc, category, color, checkedPlaces);
      if (score >= 3) {
        matches.push({ item: item, score: score });
      }
    }
    matches.sort(function (a, b) {
      return b.score - a.score;
    });

    showMatches(matches);
  });
}

function showMatches(matches) {
  let box = document.getElementById("resultsBox");
  let results = document.getElementById("results");
  box.classList.remove("hidden");

  if (matches.length === 0) {
    results.innerHTML = "<p>Nothing matches yet. Check back in a few days, items get turned in all the time!</p>";
    return;
  }

  let html = "";
  for (let i = 0; i < matches.length; i++) {
    let item = matches[i].item;
    // turns the score into a percent so its easier to understand
    let percent = Math.min(100, Math.round(matches[i].score / 10 * 100));
    html += '<div class="item">' +
      photoHtml(item) +
      '<div>' +
      '<h3>' + clean(item.name) + '</h3>' +
      '<p class="match">' + percent + '% match</p>' +
      '<p>' + item.color + ', ' + item.category + '</p>' +
      '<p>Found at: ' + item.place + ' on ' + item.date + '</p>' +
      tagsHtml(item.tags) +
      '<br><button class="small" onclick="openClaim(' + item.id + ')">This might be mine</button>' +
      '<div class="claimform hidden" id="claim' + item.id + '">' +
      '<label>Your name</label><input type="text" id="cName' + item.id + '">' +
      '<label>Student ID</label><input type="text" id="cId' + item.id + '">' +
      '<button class="small" onclick="sendClaim(' + item.id + ')">Send claim</button>' +
      '<div id="cMsg' + item.id + '"></div>' +
      '</div>' +
      '</div>' +
      '</div>';
  }
  results.innerHTML = html;
}

function openClaim(id) {
  document.getElementById("claim" + id).classList.toggle("hidden");
}

// sending a claim, if you already claimed the item it just gives you your old code back
function sendClaim(itemId) {
  let name = document.getElementById("cName" + itemId).value.trim();
  let studentId = document.getElementById("cId" + itemId).value.trim();
  let detail = document.getElementById("lostDetails").value.trim();
  let msg = document.getElementById("cMsg" + itemId);

  if (!name || !studentId) {
    msg.innerHTML = "<p>Please fill in your name and student ID.</p>";
    return;
  }

  let claims = getClaims();
  for (let i = 0; i < claims.length; i++) {
    if (claims[i].itemId === itemId && claims[i].studentId === studentId) {
      msg.innerHTML = "<p>You already claimed this item. Your code is <b>" + claims[i].code + "</b>.</p>";
      return;
    }
  }

  let code = makeCode();
  claims.push({ code: code, itemId: itemId, name: name, studentId: studentId, detail: detail, status: "pending" });
  saveClaims(claims);

  msg.innerHTML = '<div class="message">Claim sent! Your claim code is<br><span class="code">' + code + '</span><br>' +
    'Save this code. The front office will check your answer. Use "Check My Claim" to see if it got approved, then bring your student ID to pick it up.</div>';
}

// found item form, the date starts as today
let foundForm = document.getElementById("foundForm");
if (foundForm) {
  document.getElementById("foundDate").value = new Date().toISOString().slice(0, 10);

  foundForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let file = document.getElementById("foundPhoto").files[0];
    if (file) {
      shrinkPhoto(file, function (photo) {
        addFoundItem(photo);
      });
    } else {
      addFoundItem("");
    }
  });
}

// makes photos smaller so they fit in localStorage
function shrinkPhoto(file, done) {
  let reader = new FileReader();
  reader.onload = function () {
    let img = new Image();
    img.onload = function () {
      let canvas = document.createElement("canvas");
      let size = 300;
      let scale = size / Math.max(img.width, img.height);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      done(canvas.toDataURL("image/jpeg", 0.7));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function addFoundItem(photo) {
  let tagText = document.getElementById("foundTags").value;
  let tags = [];
  let parts = tagText.split(",");
  for (let i = 0; i < parts.length; i++) {
    let t = parts[i].trim().toLowerCase();
    if (t) {
      tags.push(t);
    }
  }

  let items = getItems();
  let newItem = {
    id: Date.now(),
    name: document.getElementById("foundName").value.trim(),
    category: document.getElementById("foundCategory").value,
    color: document.getElementById("foundColor").value,
    place: document.getElementById("foundPlace").value,
    date: document.getElementById("foundDate").value,
    tags: tags,
    details: document.getElementById("foundDetails").value.trim(),
    photo: photo,
    status: "available"
  };
  items.push(newItem);

  try {
    saveItems(items);
  } catch (err) {
    document.getElementById("foundMessage").innerHTML = "<p>Couldn't save, storage is full. Try without a photo.</p>";
    return;
  }

  foundForm.reset();
  document.getElementById("foundDate").value = new Date().toISOString().slice(0, 10);
  document.getElementById("foundMessage").innerHTML = '<div class="message">Thanks! Please drop the item off at the front office so the owner can pick it up.</div>';
}

// check my claim, looks up your code and tells you where your claim is at
let checkForm = document.getElementById("checkForm");
if (checkForm) {
  checkForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let code = document.getElementById("checkCode").value.trim().toUpperCase();
    let result = document.getElementById("checkResult");
    let claims = getClaims();
    let claim = findClaim(claims, code);

    if (!claim) {
      result.innerHTML = "<p>We couldn't find that code. Double check it.</p>";
      return;
    }

    let item = findItem(getItems(), claim.itemId);
    let itemName = "your item";
    if (item) {
      itemName = clean(item.name);
    }

    if (claim.status === "pending") {
      result.innerHTML = '<div class="message">Your claim for <b>' + itemName + '</b> is still being reviewed. Check back later!</div>';
    } else if (claim.status === "approved") {
      result.innerHTML = '<div class="message">Approved! Come to the front office with your student ID and code <b>' + claim.code + '</b> to pick up <b>' + itemName + '</b>.</div>';
    } else if (claim.status === "picked up") {
      result.innerHTML = '<div class="message">You already picked up <b>' + itemName + '</b>. Glad you got it back!</div>';
    } else {
      result.innerHTML = "<p>Sorry, your claim didn't match what we have. If you think this is a mistake, stop by the front office.</p>";
    }
  });
}

// staff login, password is only checked here so its not really secure, just for the demo
let loginForm = document.getElementById("loginForm");
if (loginForm) {
  if (sessionStorage.getItem("chsStaff") === "yes") {
    showStaff();
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (document.getElementById("password").value === "cowboys") {
      sessionStorage.setItem("chsStaff", "yes");
      showStaff();
    } else {
      document.getElementById("loginMessage").innerHTML = "<p>Wrong password.</p>";
    }
  });
}

function showStaff() {
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("staffArea").classList.remove("hidden");
  showClaims();
  showAllItems();
}

function showClaims() {
  let claims = getClaims();
  let items = getItems();
  let html = "";

  for (let i = 0; i < claims.length; i++) {
    let c = claims[i];
    if (c.status !== "pending" && c.status !== "approved") {
      continue;
    }
    let item = findItem(items, c.itemId);
    if (!item) {
      continue;
    }

    let buttons = "";
    if (c.status === "pending") {
      buttons = '<button class="small" onclick="setClaim(\'' + c.code + '\', \'approved\')">Approve</button>' +
        '<button class="small gray" onclick="setClaim(\'' + c.code + '\', \'denied\')">Deny</button>';
    } else {
      buttons = '<button class="small" onclick="setClaim(\'' + c.code + '\', \'picked up\')">Mark picked up</button>';
    }

    html += '<div class="item">' +
      photoHtml(item) +
      '<div>' +
      '<h3>' + clean(item.name) + '</h3>' +
      '<p><b>' + clean(c.name) + '</b>, ID: ' + clean(c.studentId) + '</p>' +
      '<p><b>They said:</b> ' + clean(c.detail) + '</p>' +
      '<p class="details"><b>Specific details:</b> ' + clean(item.details) + '</p>' +
      buttons +
      '</div>' +
      '</div>';
  }

  if (html === "") {

    html = "<p>No claims right now.</p>";

  }
  document.getElementById("claimList").innerHTML = html;
}

// approving a claim takes the item out of the search so nobody else can claim it
function setClaim(code, status) {
  let claims = getClaims();
  let items = getItems();
  let claim = findClaim(claims, code);
  claim.status = status;

  let item = findItem(items, claim.itemId);
  if (status === "approved") {
    item.status = "claimed";
  }
  if (status === "picked up") {
    item.status = "picked up";
  }

  saveClaims(claims);
  saveItems(items);
  showClaims();
  showAllItems();
}

// items older than 30 days get flagged so the office knows they can donate them
function showAllItems() {
  let items = getItems();
  let html = "";
  for (let i = items.length - 1; i >= 0; i--) {
    let item = items[i];
    let days = Math.floor((new Date() - new Date(item.date)) / 86400000);
    let oldNote = "";
    if (days > 30 && item.status === "available") {
      oldNote = ' <span class="match">(over 30 days, ready to donate)</span>';
    }

    html += '<div class="item">' +
      photoHtml(item) +
      '<div>' +
      '<h3>' + clean(item.name) + oldNote + '</h3>' +
      '<p>' + item.color + ', ' + item.category + ', ' + item.place + ', ' + item.date + '</p>' +
      '<p>Status: <b>' + item.status + '</b></p>' +
      '<p class="details"><b>Specific details:</b> ' + clean(item.details) + '</p>' +
      tagsHtml(item.tags) +
      '<br><button class="small gray" onclick="removeItem(' + item.id + ')">Remove</button>' +
      '</div>' +
      '</div>';
  }
  if (html === "") {
    html = "<p>No items yet.</p>";
  }
  document.getElementById("itemList").innerHTML = html;
}

function removeItem(id) {
  let items = getItems();
  let newItems = [];
  for (let i = 0; i < items.length; i++) {
    if (items[i].id !== id) {
      newItems.push(items[i]);
    }
  }
  saveItems(newItems);
  showAllItems();
  showClaims();
}

// slide in menu for phones, closes with the x, the dark area, or the escape key
let menuBtn = document.getElementById("menuBtn");
let menuClose = document.getElementById("menuClose");

function openMenu() {
  document.body.classList.add("menu-open");
  menuBtn.setAttribute("aria-expanded", "true");
  menuClose.focus();
}

function closeMenu() {
  if (!document.body.classList.contains("menu-open")) {
    return;
  }
  document.body.classList.remove("menu-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.focus();
}

menuBtn.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
document.getElementById("menuShade").addEventListener("click", closeMenu);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeMenu();
  }
});
