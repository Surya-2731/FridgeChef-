 const groceryList = JSON.parse(localStorage.getItem("groceryList")) || [];

    document.addEventListener("DOMContentLoaded", () => {
      document.getElementById("generateBtn").addEventListener("click", processIngredients);
      document.getElementById("addGroceryBtn").addEventListener("click", addGroceryItem);
      document.getElementById("clearGroceryBtn").addEventListener("click", clearGroceryList);
      renderGroceryList();
    });

    function processIngredients() {
      const input = document.getElementById("ingredientInput").value.toLowerCase().trim();
      const dateInput = document.getElementById("dateInput").value;
      const chatBox = document.getElementById("chat-box");
      chatBox.innerHTML = "";

      if (!input || !dateInput) {
        chatBox.innerHTML = "<em>⚠️ Please enter an ingredient and a date.</em>";
        return;
      }

      const expiring = ['old bread', 'spinach', 'sour milk'];
      const substitutes = {
        'spinach': "Try kale or Swiss chard for a similar texture and flavor.",
        'eggs': "Use flaxseed gel (1 tbsp flax + 3 tbsp water) as an egg substitute in baking.",
        'old bread': "Use fresh bread slightly toasted, or breadcrumbs in many recipes.",
        'milk': "You can use oat milk or almond milk in equal measure.",
        'tomato': "Canned tomatoes or tomato paste diluted with water can work.",
        'butter': "Olive oil or ghee are great alternatives for cooking and baking.",
        'cheese': "Use nutritional yeast or vegan cheese slices as alternatives.",
        'onions': "Try leeks or shallots — they give similar aroma and flavor.",
        'garlic': "Garlic powder or garlic paste are convenient substitutes.",
        'chicken': "Use tofu or paneer for vegetarian meals, or tempeh for protein.",
        'rice': "Quinoa or couscous can work similarly in most recipes.",
        'carrots': "Try sweet potatoes or pumpkin in soups and stews.",
        'capsicum': "Use zucchini or eggplant slices for similar volume and texture.",
        'yogurt': "Use buttermilk or dairy-free yogurt alternatives.",
        'potatoes': "Use sweet potatoes or turnips depending on recipe."
      };

      const recipes = {
        'spinach': ["Spinach Omelet – Quick and protein-rich breakfast option.", "Creamy Spinach Pasta – Perfect for dinner.", "Green Smoothie – Great for detox."],
        'eggs': ["Egg Curry – Spicy and filling.", "Shakshuka – Poached eggs in tomato sauce.", "Scrambled Eggs – Fast and classic."],
        'old bread': ["Bread Pizza – Toast with toppings.", "Bread Pudding – Delicious dessert.", "Homemade Croutons – For soups and salads."],
        'milk': ["Milk Pancakes – Soft and fluffy.", "Creamy Porridge – Breakfast staple.", "Milk Tea – Refreshing beverage."],
        'tomato': ["Tomato Soup – Light and warm.", "Bruschetta – Italian toast with toppings.", "Tomato Rice – South Indian comfort food."],
        'butter': ["Garlic Butter Naan – Indian bread.", "Buttered Veggies – Side dish idea."],
        'cheese': ["Grilled Cheese Sandwich – Golden, crispy, and cheesy.", "Cheese Omelet – Great for brunch."],
        'onions': ["Onion Rings – Crispy snack.", "Onion Gravy – Base for many curries."],
        'garlic': ["Garlic Bread – With cheese or plain.", "Garlic Chicken – Flavor-packed dinner."],
        'chicken': ["Grilled Chicken – Healthy protein option.", "Chicken Curry – Spicy and hearty."],
        'rice': ["Fried Rice – Quick and versatile.", "Tomato Rice – Great with yogurt."],
        'carrots': ["Carrot Soup – Creamy and sweet.", "Stir Fry – With soy and spices."],
        'capsicum': ["Stuffed Capsicum – Baked or pan-fried.", "Veg Stir Fry – Quick weekday meal."],
        'yogurt': ["Raita – Side for spicy dishes.", "Curd Rice – South Indian cooling dish."],
        'potatoes': ["Mashed Potatoes – Creamy and smooth.", "Potato Curry – For roti or rice."]
      };

      const [name, quantity] = input.split(":").map(i => i.trim());
      const itemName = name;
      const itemQty = quantity || "unknown quantity";
      const addedDate = new Date(dateInput);
      const today = new Date();
      const diffDays = Math.floor((today - addedDate) / (1000 * 60 * 60 * 24));
      const isOld = diffDays > 5;

      let output = `<strong>🧊 Ingredient:</strong> ${itemName} (${itemQty})<br><strong>📅 Date Added:</strong> ${addedDate.toLocaleDateString()}`;

      if (isOld) {
        output += `<div class="highlight-warning">⚠️ This item is <strong>${diffDays} days old</strong>! Consider using or discarding it soon.</div>`;
      }

      if (expiring.includes(itemName) && recipes[itemName]) {
        output += `⚠️ <strong>Use Soon:</strong> Your ${itemName} is perishable. Consider making <em>${recipes[itemName][0]}</em> today.<br><br>`;
      }

      if (recipes[itemName]) {
        const suggestions = recipes[itemName].map(r => `• ${r}`).join("<br>");
        output += `<strong><BR>👩‍🍳 Recipe Ideas:</strong><br>${suggestions}<br><br>`;
      } else {
        output += `<em>No known recipes for this ingredient.</em><br><br>`;
      }

      output += `<strong>🔄 Substitution Tip:</strong><br>${substitutes[itemName] || "No direct substitute found — try checking online or experimenting based on flavor and texture."}<br><br>`;
      output += `<strong>📝 Tip:</strong> Always label your fridge items with purchase dates to reduce food waste.`;
      chatBox.innerHTML = output;
    }
// Add grocery da
    function addGroceryItem() {
      const input = document.getElementById("groceryInput").value.trim();
      if (input) {
        groceryList.push(input);
        localStorage.setItem("groceryList", JSON.stringify(groceryList));
        renderGroceryList();
        document.getElementById("groceryInput").value = "";
      }
    }

    function renderGroceryList() {
      const listBox = document.getElementById("grocery-list");
      if (groceryList.length === 0) {
        listBox.innerHTML = "<em>Your list is empty.</em>";
        return;
      }
      listBox.innerHTML =
        "<ul>" +
        groceryList
          .map((item, index) => `<li>🛒 ${item} <button onclick="deleteGroceryItem(${index})">Delete</button></li>`)
          .join("") +
        "</ul>";
    }

    function deleteGroceryItem(index) {
      groceryList.splice(index, 1);
      localStorage.setItem("groceryList", JSON.stringify(groceryList));
      renderGroceryList();
    }

    function clearGroceryList() {
      if (confirm("Clear all items from your grocery list?")) {
        groceryList.length = 0;
        localStorage.removeItem("groceryList");
        renderGroceryList();
      }
    }
    // voice assist start

    function startVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Speech Recognition not supported. Use Chrome for best results.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.continuous = false;

  // Removed alert on start
  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    document.getElementById("ingredientInput").value = transcript;
    console.log("Voice Input:", transcript);
  };

  recognition.onerror = function (event) {
    alert("Voice input error: " + event.error);
  };

  recognition.start();
}

// voice assist end