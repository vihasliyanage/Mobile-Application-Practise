import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image} from 'react-native';

export default function App() {
  return (
    <View>
      <View style={{flex :1, flexDirection: 'row', justifyContent: 'center',paddingTop: 500}}>
        {/*<Text style={{color: 'white', fontSize: 50, paddingLeft: 20}}>Hello, World!</Text> */}
        <View style={{backgroundColor: 'red',height: 50,width: 50  }}></View>
        <View style={{backgroundColor: 'yellow',height: 50,width: 50 }}></View>
        <View style={{backgroundColor: 'green',height: 50,width: 50  }}></View>
      </View>
      {/*<Image source={{uri: 'https://reactnative.dev/img/tiny_logo.png'}}
         style={{width: 200, height: 200, marginLeft: 100}} /> */}
      
    </View>
    
  );
}


