import { Link } from 'expo-router';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { Avatar, Card, Text } from 'react-native-paper'; 
import userData from './data.json';
import styles from './AppStyles';

export default function userList() {
  return(
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {userData.map((users, index) => (
          <Card key={index} style={styles.card}>
            <Link href={{
              pathname: "/profile",
              params: { userName: users.name }
            }} push asChild>
                <TouchableOpacity style={styles.card}
                >
                <Card.Content style={styles.cardContent}>
                  <Avatar.Image
                  size={70}
                  source={{ uri: users.photo_url}}
                />
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle} variant="titleMedium">
                    {users.name}
                  </Text>
                  <Text style={styles.cardDescription} variant="bodyMedium">
                    {users.email}
                  </Text>
                </View>
                </Card.Content>
                </TouchableOpacity>
              </Link>
          </Card>
        ))}
      </ScrollView>
  );
};