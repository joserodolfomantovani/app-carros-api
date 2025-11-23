import { View, TouchableOpacity, Text } from "react-native";
import  AntDesign  from "react-native-vector-icons/AntDesign";
import { styles } from "./style";

export default function BuyButton() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button}>
        <AntDesign
          name="shoppingcart"
          size={24}
          color="white"
          style={styles.icon}
        />
        <Text style={styles.buttonText}> Buy This</Text>
      </TouchableOpacity>
    </View>
  );
}
