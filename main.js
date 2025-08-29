const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data;

    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid request format. 'data' must be an array.",
      });
    }

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0;
    let alphabet_chars = "";

    data.forEach((item) => {
      if (!isNaN(item) && !isNaN(parseFloat(item))) {
        const num = parseInt(item, 10);
        sum += num;
        if (num % 2 === 0) {
          even_numbers.push(String(item));
        } else {
          odd_numbers.push(String(item));
        }
      } else if (typeof item === "string" && /^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        alphabet_chars += item;
      } else {
        special_characters.push(String(item));
      }
    });

    const reversed_alphabets = alphabet_chars.split("").reverse().join("");
    let concat_string = "";
    for (let i = 0; i < reversed_alphabets.length; i++) {
      if (i % 2 === 0) {
        concat_string += reversed_alphabets[i].toLowerCase();
      } else {
        concat_string += reversed_alphabets[i].toUpperCase();
      }
    }

    const response = {
      is_success: true,
      user_id: "saumil_singh_rana_15072004",
      email: "saumilsingh.rana2022@vitstudent.ac.in",
      roll_number: "22BEC1310",
      odd_numbers: odd_numbers,
      even_numbers: even_numbers,
      alphabets: alphabets,
      special_characters: special_characters,
      sum: String(sum),
      concat_string: concat_string,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).json({
      is_success: false,
      error: "An internal server error occurred.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
