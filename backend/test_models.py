
import tensorflow as tf
import os

print("Loading RNN model...")
rnn_model = tf.keras.models.load_model("basic_rnn_model.keras")
print("RNN model loaded successfully!")

print("\nLoading LSTM model...")
lstm_model = tf.keras.models.load_model("lstm_model.keras")
print("LSTM model loaded successfully!")

print("\nRNN Parameters:", rnn_model.count_params())
print("LSTM Parameters:", lstm_model.count_params())

print("\nBoth models are ready!")
