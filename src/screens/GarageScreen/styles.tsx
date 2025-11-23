import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',  
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e1e20',
  },
  cameraBox:{
    position:'relative',
    borderWidth:2,
    borderColor:'#fff',
    width:350,
    height:'90%',
    marginBottom:20,
    borderRadius:10,
  },
  triangleCorner:{
    position:'absolute',
    width:0,
    height:0,
    borderStyle:'solid',
    borderTopWidth:20,
    borderTopColor:'#fff',
    borderRightWidth:20,
     borderRightColor:'transparent',
   
   
   
  },
  topRight:{
    top:0,
    right:0,
    transform:[{rotate:'90deg'}],
  },
  bottomRight:{
    bottom:0,
    right:0,
    transform:[{rotate:'180deg'}],  
  },
  bottomLeft:{
    bottom:0,
    left:0,
    transform:[{rotate:'270deg'}],  
  },
});