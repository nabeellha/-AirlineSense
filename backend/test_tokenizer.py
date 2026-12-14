
import json
from tensorflow.keras.preprocessing.text import tokenizer_from_json

with open("tokenizer.json", "r", encoding="utf-8") as file:
    tokenizer_data = json.load(file)

tokenizer = tokenizer_from_json(json.dumps(tokenizer_data))

with open("project_config.json", "r", encoding="utf-8") as file:
    config = json.load(file)

print("Tokenizer loaded successfully!")
print("Vocabulary size:", len(tokenizer.word_index))
print("Maximum words:", config["max_words"])
print("Maximum sequence length:", config["max_len"])
print("Labels:", config["labels"])
