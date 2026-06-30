import { Link } from "expo-router";
import { Button, Image, Text, View } from "react-native";
import { mainStyles } from "../style/style";

export default function Index() {
  return (
    <View style={mainStyles.container}>
      <Text style={mainStyles.header}>Header 1</Text>
      <Text style={mainStyles.title}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non, iusto ut nam veritatis ea ipsa ducimus deleniti dignissimos architecto cum perferendis voluptate ratione modi qui provident aperiam natus! Suscipit, autem.</Text>
      
      <Image source={require('../images/dragongud.jpg')} style={{width: 200, height: 400}}></Image>    
      <Link href='/src/education' style={{color:'blue', fontSize:20 }}>Education</Link>
      <Link href='/src/contact' style={{color:'blue', fontSize:20 }}>Contact</Link>
      
      <Link href='/src/contact' push asChild>
        <Button title="See my Contact"/>
      </Link>

    </View>
  );
}