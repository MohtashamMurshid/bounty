import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api"; // adjust path if different

export default function AddBounty() {
  const createBounty = useMutation(api.bounty.createBounty);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [reward, setReward] = useState("");
  const user = useQuery(api.users.getCurrentUser);

  const handleSubmit = async () => {
    try {
      await createBounty({
        title,
        description,
        createdBy: user,
        assignedTo: null,
        status: "open",
        category,
        location,
        reward: Number(reward),
        images: [],
      });

      // Reset form
      setTitle("");
      setDescription("");
      setCategory("");
      setLocation("");
      setReward("");
      alert("Bounty created ✅");
    } catch (err) {
      console.error(err);
      alert("Failed to create bounty ❌");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Bounty</Text>

      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TextInput
        style={styles.input}
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
      />

      <TextInput
        style={styles.input}
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
      />

      <TextInput
        style={styles.input}
        placeholder="Reward"
        value={reward}
        keyboardType="numeric"
        onChangeText={setReward}
      />

      <Button title="Create Bounty" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
});
