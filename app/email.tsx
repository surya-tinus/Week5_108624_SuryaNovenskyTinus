import { Link } from "expo-router";
import { Button, Text, View} from "react-native";
import styles from "./AppStyles";

export default function email() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Email Screen</Text>
            <Link href="/home" push asChild>
                <Button title="Back to Home" />
            </Link>
        </View>
    )
}