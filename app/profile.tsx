import { Link, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";
import userData from './data.json';
import { Avatar, Card } from 'react-native-paper';
import styles from "./AppStyles";


export default function home() {
    const { userName } = useLocalSearchParams<{ userName: string }>();
    return (
        
        <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
            <Avatar.Image
                  size={150}
                  source={{ uri: userData.find(user => user.name === userName)?.photo_url}}
                />
            <Text style={styles.cardTitle}>{userName}&apos;s Profile</Text>
            <Text style={styles.cardDescription}>{userData.find(user => user.name === userName)?.email}</Text>
            
            <Link href="/home" push asChild>
                <Button title="Back to Home" />
            </Link>
        </View>
        
    )
}