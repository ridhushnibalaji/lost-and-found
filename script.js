const categories = ["Water Bottle", "Electronics", "Clothing", "Bag / Backpack", "Keys", "Wallet / ID", "Jewelry", "School Supplies", "Sports Gear", "Other"];
const colors = ["Black", "White", "Gray", "Red", "Blue", "Green", "Yellow", "Orange", "Pink", "Purple", "Brown", "Silver", "Gold", "Multicolor"];
const places = ["Cafeteria", "Library", "Main Gym", "Football Stadium", "Hallways", "Classroom", "Auditorium", "Locker Rooms", "Parking Lot", "Bus Loop", "Courtyard", "Band Hall"];

const sampleItems = [
  { id: 1, name: "Water bottle", category: "Water Bottle", color: "Black", place: "Cafeteria", date: "2026-11-20", tags: ["hydro flask", "stickers", "metal"], details: "Has a Taylor Swift sticker and a dent on the bottom", photo: "", status: "available" },
  { id: 2, name: "AirPods case", category: "Electronics", color: "White", place: "Library", date: "2026-11-21", tags: ["airpods", "earbuds", "apple"], details: "Initials J.M. scratched on the back of the case", photo: "", status: "available" },
  { id: 3, name: "Hoodie", category: "Clothing", color: "Red", place: "Main Gym", date: "2026-11-18", tags: ["hoodie", "sweatshirt", "coppell"], details: "Size M, says Coppell Soccer on the back", photo: "", status: "available" },
  { id: 4, name: "Car keys", category: "Keys", color: "Silver", place: "Parking Lot", date: "2026-11-22", tags: ["keys", "toyota", "keychain"], details: "Keychain is a little rubber duck", photo: "", status: "available" },
  { id: 5, name: "Calculator", category: "School Supplies", color: "Black", place: "Classroom", date: "2026-11-19", tags: ["ti-84", "calculator", "graphing"], details: "Name written on the back in silver sharpie: Priya", photo: "", status: "available" },
  { id: 6, name: "Backpack", category: "Bag / Backpack", color: "Blue", place: "Bus Loop", date: "2026-11-23", tags: ["backpack", "jansport", "bag"], details: "Has a chemistry notebook and a pencil pouch with a cat on it inside", photo: "", status: "available" }
];

function getItems() {
  let saved = localStorage.getItem("chsLostItems");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("chsLostItems", JSON.stringify(sampleItems));
  return sampleItems;
}

function saveItems(items) {
  localStorage.setItem("chsLostItems", JSON.stringify(items));
}

function getClaims() {
  let saved = localStorage.getItem("chsLostClaims");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function saveClaims(claims) {
  localStorage.setItem("chsLostClaims", JSON.stringify(claims));
}

function clean(text) {
  let div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function fillSelect(id, list) {
  let select = document.getElementById(id);
  if (!select) return;
  select.innerHTML = '<option value="">Choose</option>';
  for (let i = 0; i < list.length; i++) {
    select.innerHTML += '<option value="' + list[i] + '">' + list[i] + '</option>';
  }
}

function fillChecks(id, list) {
  let box = document.getElementById(id);
  if (!box) return;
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

function makeCode() {
  return "CHS-" + Math.floor(1000 + Math.random() * 9000);
}

function scoreItem(item, desc, category, color, checkedPlaces) {
  let score = 0;
  if (item.category === category) score += 3;
  if (item.color === color) score += 2;
  if (checkedPlaces.includes(item.place)) score += 2;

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
      if (item.status !== "available") continue;
      if (lostDate && item.date < lostDate) continue;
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
    let percent = Math.min(100, Math.round(matches[i].score / 10 * 100));
    html += '<div class="item">' +
      photoHtml(item) +
      '<div>' +
      '<h3>' + clean(item.name) + '</h3>' +
      '<p class="match">' + percent + '% match</p>' +
      '<p>' + item.color + ' &middot; ' + item.category + '</p>' +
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

function sendClaim(itemId) {
  let name = document.getElementById("cName" + itemId).value.trim();
  let studentId = document.getElementById("cId" + itemId).value.trim();
  let detail = document.getElementById("lostDetails").value.trim();
  let msg = document.getElementById("cMsg" + itemId);

  if (!name || !studentId || detail.length < 10) {
    msg.innerHTML = "<p>Please fill in your name and student ID, and add some details about your item in the box above.</p>";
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
    if (t) tags.push(t);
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

let checkForm = document.getElementById("checkForm");
if (checkForm) {
  checkForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let code = document.getElementById("checkCode").value.trim().toUpperCase();
    let result = document.getElementById("checkResult");
    let claims = getClaims();
    let claim = claims.find(function (c) { return c.code === code; });

    if (!claim) {
      result.innerHTML = "<p>We couldn't find that code. Double check it.</p>";
      return;
    }

    let item = getItems().find(function (it) { return it.id === claim.itemId; });
    let itemName = item ? clean(item.name) : "your item";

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
    if (c.status !== "pending" && c.status !== "approved") continue;
    let item = items.find(function (it) { return it.id === c.itemId; });
    if (!item) continue;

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
      '<h3>' + clean(item.name) + ' <span class="hint">(' + c.code + ' - ' + c.status + ')</span></h3>' +
      '<p><b>' + clean(c.name) + '</b> &middot; ID: ' + clean(c.studentId) + '</p>' +
      '<p><b>They said:</b> ' + clean(c.detail) + '</p>' +
      '<p class="details"><b>Specific details:</b> ' + clean(item.details) + '</p>' +
      buttons +
      '</div>' +
      '</div>';
  }

  if (html === "") html = "<p>No claims right now.</p>";
  document.getElementById("claimList").innerHTML = html;
}

function setClaim(code, status) {
  let claims = getClaims();
  let items = getItems();
  let claim = claims.find(function (c) { return c.code === code; });
  claim.status = status;

  let item = items.find(function (it) { return it.id === claim.itemId; });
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

function showAllItems() {
  let items = getItems();
  let html = "";
  for (let i = items.length - 1; i >= 0; i--) {
    let item = items[i];
    let days = Math.floor((new Date() - new Date(item.date)) / 86400000);
    let oldNote = days > 30 && item.status === "available" ? ' <span class="match">(over 30 days, ready to donate)</span>' : "";

    html += '<div class="item">' +
      photoHtml(item) +
      '<div>' +
      '<h3>' + clean(item.name) + oldNote + '</h3>' +
      '<p>' + item.color + ' &middot; ' + item.category + ' &middot; ' + item.place + ' &middot; ' + item.date + '</p>' +
      '<p>Status: <b>' + item.status + '</b></p>' +
      '<p class="details"><b>Specific details:</b> ' + clean(item.details) + '</p>' +
      tagsHtml(item.tags) +
      '<br><button class="small gray" onclick="removeItem(' + item.id + ')">Remove</button>' +
      '</div>' +
      '</div>';
  }
  if (html === "") html = "<p>No items yet.</p>";
  document.getElementById("itemList").innerHTML = html;
}

function removeItem(id) {
  let items = getItems().filter(function (it) { return it.id !== id; });
  saveItems(items);
  showAllItems();
  showClaims();
}
