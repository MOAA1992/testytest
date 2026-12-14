
/* =========================
   DEFAULT REWARDS
========================= */

const originalItems = [
    "باكو شاي",
    "باكو بسكويت لزوم السقسقة والفتافيت",
    "كيس نسكافيه اعمله وسقسق فيه",
    "كيس نسكويك",
    "تمشي بدري لو معندكش أشراف",
    "باكيت ينسون",
    "باكيت نعناع",
    "رفع تأخير يوم",
    "باكيت كركاديه",
    "شيكولاتة",
    "فطار بكرة ساندوتش طعمية",
    "هوهز",
    "فنجان قهوة تشربه مع المدير",
    "هولز"
];

/* =========================
   STORAGE
========================= */

const STORAGE_KEY = "schoolRewards";

function loadItems() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved === null) {
            return [...originalItems];
        }

        const parsed = JSON.parse(saved);

        if (
            Array.isArray(parsed) &&
            parsed.every(item => typeof item === "string")
        ) {
            return parsed;
        }
    } catch (error) {
        console.error("Storage error:", error);
    }

    return [...originalItems];
}

let items = loadItems();

function saveItems() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        return true;
    } catch (error) {
        console.error("Could not save rewards:", error);
        alert("حدث خطأ أثناء حفظ البيانات!");
        return false;
    }
}

/* =========================
   VISITOR PAGE
========================= */

function showRandomMessage() {
    const messageElement = document.getElementById("random-message");

    if (!messageElement) return;

    if (items.length === 0) {
        messageElement.textContent = "لا توجد جوائز حالياً ❤️";
        return;
    }

    const randomIndex = Math.floor(Math.random() * items.length);

    messageElement.textContent = "🎉🎁 " + items[randomIndex];
}

/* =========================
   ADMIN PAGE
========================= */

const listElement = document.getElementById("itemsList");
const countElement = document.getElementById("count");
const searchElement = document.getElementById("search");
const addForm = document.getElementById("add-form");
const newItemInput = document.getElementById("newItem");
const resultElement = document.getElementById("result");
const statusElement = document.getElementById("status-message");

function renderList() {
    if (!listElement) return;

    const search = searchElement.value.trim().toLowerCase();

    const filtered = items
        .map((item, index) => ({ item, index }))
        .filter(entry =>
            entry.item.toLowerCase().includes(search)
        );

    countElement.textContent = "عدد الجوائز: " + items.length;

    listElement.replaceChildren();

    if (filtered.length === 0) {
        listElement.textContent = "لا توجد هدايا مطابقة.";
        return;
    }

    filtered.forEach(({ item, index }) => {
        const row = document.createElement("div");
        row.className = "item";

        const name = document.createElement("span");
        name.className = "item-name";
        name.textContent = "🎁 " + item;

        const actions = document.createElement("div");
        actions.className = "actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "✏️ تعديل";
        editButton.addEventListener("click", () => editItem(index));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "🗑️ حذف";
        deleteButton.addEventListener("click", () => deleteItem(index));

        actions.append(editButton, deleteButton);
        row.append(name, actions);

        listElement.appendChild(row);
    });
}

/* ADD REWARD */

if (addForm) {
    addForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const value = newItemInput.value.trim();

        if (!value) {
            alert("اكتب اسم الهدية أولاً!");
            return;
        }

        items.push(value);

        if (saveItems()) {
            newItemInput.value = "";
            renderList();
            statusElement.textContent = "✅ تمت إضافة الهدية بنجاح!";
        }
    });
}

/* EDIT REWARD */

function editItem(index) {
    const value = prompt("اكتب الاسم الجديد:", items[index]);

    if (value === null || !value.trim()) return;

    const oldValue = items[index];
    items[index] = value.trim();

    if (saveItems()) {
        renderList();
        statusElement.textContent = "✅ تم تعديل الهدية!";
    } else {
        items[index] = oldValue;
    }
}

/* DELETE REWARD */

function deleteItem(index) {
    if (!confirm("هل أنت متأكد من حذف هذه الهدية؟")) return;

    const removed = items.splice(index, 1);

    if (saveItems()) {
        renderList();
        statusElement.textContent = "🗑️ تم حذف الهدية!";
    } else {
        items.splice(index, 0, removed[0]);
    }
}

/* SEARCH */

if (searchElement) {
    searchElement.addEventListener("input", renderList);
}

/* RANDOM TEST */

const testButton = document.getElementById("test-btn");

if (testButton) {
    testButton.addEventListener("click", function() {
        if (items.length === 0) {
            resultElement.textContent = "لا توجد هدايا في القائمة!";
            return;
        }

        const selected = items[
            Math.floor(Math.random() * items.length)
        ];

        resultElement.textContent =
            "🎉 مبروك كسبت معانا 🎁 " + selected;
    });
}

/* RESET */

const resetButton = document.getElementById("reset-btn");

if (resetButton) {
    resetButton.addEventListener("click", function() {
        if (!confirm("هل تريد استعادة القائمة الأصلية؟")) return;

        const previous = items;
        items = [...originalItems];

        if (saveItems()) {
            renderList();
            resultElement.textContent = "الجائزة ستظهر هنا ❤️";
            statusElement.textContent = "✅ تمت استعادة القائمة الأصلية!";
        } else {
            items = previous;
        }
    });
}

/* INITIALIZE */

showRandomMessage();
renderList();
