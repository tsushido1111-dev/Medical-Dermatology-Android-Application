import React,{useMemo,useState} from 'react';
import {Alert,Text,View,StyleSheet,TextInput} from 'react-native';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Screen} from '@/components/Screen';import {TopBar} from '@/components/TopBar';import {Button} from '@/components/Button';
import {doctors} from '@/data/doctors';import {useApp} from '@/context/AppContext';import {theme} from '@/constants/theme';import {formatKZT} from '@/utils/currency';
const digits=(v:string)=>v.replace(/\D/g,'');
function luhn(value:string){const a=digits(value);if(a.length<13||a.length>19)return false;let sum=0,alt=false;for(let i=a.length-1;i>=0;i--){let n=Number(a[i]);if(alt){n*=2;if(n>9)n-=9;}sum+=n;alt=!alt;}return sum%10===0;}
export default function Payment(){
 const p=useLocalSearchParams<{doctorId:string;date:string;time:string;service:string}>(),r=useRouter(),{addAppointment}=useApp();
 const d=doctors.find(x=>x.id===p.doctorId)||doctors[0];
 const [number,setNumber]=useState(''),[holder,setHolder]=useState(''),[expiry,setExpiry]=useState(''),[cvv,setCvv]=useState(''),[busy,setBusy]=useState(false);
 const cardNumber=useMemo(()=>digits(number),[number]);
 const changeNumber=(v:string)=>setNumber(digits(v).slice(0,19).replace(/(.{4})/g,'$1 ').trim());
 const changeExpiry=(v:string)=>{const x=digits(v).slice(0,4);setExpiry(x.length>2?x.slice(0,2)+'/'+x.slice(2):x);};
 const pay=async()=>{
  if(!holder.trim()||holder.trim().length<3){Alert.alert('Имя держателя','Введите имя, указанное на карте.');return;}
  if(!luhn(cardNumber)){Alert.alert('Номер карты','Проверьте номер карты.');return;}
  const m=expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);if(!m){Alert.alert('Срок действия','Введите срок в формате ММ/ГГ.');return;}
  const year=2000+Number(m[2]),month=Number(m[1]),now=new Date();if(year<now.getFullYear()||(year===now.getFullYear()&&month<now.getMonth()+1)){Alert.alert('Срок карты истёк','Проверьте срок действия карты.');return;}
  if(!/^\d{3,4}$/.test(cvv)){Alert.alert('CVV/CVC','Введите 3 или 4 цифры с обратной стороны карты.');return;}
  setBusy(true);try{
   await addAppointment({id:Date.now().toString(),doctorId:d.id,doctorName:d.name,specialty:d.specialty,date:String(p.date||'24 декабря 2026'),time:String(p.time||'10:30'),price:d.price,status:'Предстоящая',service:String(p.service||'Консультация')});
   r.replace({pathname:'/payment-success',params:{doctorName:d.name,amount:formatKZT(d.price),last4:cardNumber.slice(-4),date:String(p.date||'24 декабря 2026'),time:String(p.time||'10:30')}});
  }catch(e){Alert.alert('Ошибка оплаты','Не удалось завершить демонстрационную оплату. Попробуйте ещё раз.');}finally{setBusy(false);}
 };
 return <Screen><TopBar title="Оплата"/><View style={s.hero}><Text style={s.amount}>{formatKZT(d.price)}</Text><Text style={{color:'#DCE6FF'}}>К оплате</Text><Text style={s.usd}>Ориентировочно ${d.price} USD</Text></View>
 <Text style={s.heading}>Детали записи</Text><View style={s.card}><Text style={s.name}>{d.name}</Text><Text style={s.line}>{p.date} · {p.time}</Text><Text style={s.line}>{p.service}</Text><Text style={s.line}>{d.specialty}</Text><View style={s.divider}/><Text style={s.total}>Итого: {formatKZT(d.price)}</Text></View>
 <Text style={s.heading}>Банковская карта</Text><Text style={s.note}>Введите тестовые данные карты. Приложение не отправляет и не сохраняет полный номер карты или CVV.</Text>
 <Text style={s.label}>Номер карты</Text><TextInput style={s.input} value={number} onChangeText={changeNumber} placeholder="0000 0000 0000 0000" keyboardType="number-pad" maxLength={23}/>
 <Text style={s.label}>Имя держателя карты</Text><TextInput style={s.input} value={holder} onChangeText={setHolder} placeholder="IVAN IVANOV" autoCapitalize="characters"/>
 <View style={s.row}><View style={{flex:1}}><Text style={s.label}>Срок действия</Text><TextInput style={s.input} value={expiry} onChangeText={changeExpiry} placeholder="ММ/ГГ" keyboardType="number-pad" maxLength={5}/></View><View style={{flex:1}}><Text style={s.label}>CVV / CVC</Text><TextInput style={s.input} value={cvv} onChangeText={v=>setCvv(digits(v).slice(0,4))} placeholder="•••" keyboardType="number-pad" secureTextEntry maxLength={4}/></View></View>
 <Button title="Сохранить карту и оплатить" onPress={pay} loading={busy}/><Text style={s.note}>Демонстрационный режим: реальное списание денег не выполняется. Для приёма платежей нужен сертифицированный платёжный провайдер.</Text></Screen>
}
const s=StyleSheet.create({hero:{backgroundColor:theme.blue,borderRadius:18,padding:24,alignItems:'center'},amount:{fontSize:32,color:'white',fontWeight:'800'},usd:{color:'#DCE6FF',fontSize:11,marginTop:6},heading:{fontSize:16,fontWeight:'800',color:theme.ink,marginTop:20,marginBottom:10},card:{backgroundColor:'white',borderRadius:15,padding:16},name:{fontWeight:'800',color:theme.ink},line:{color:theme.muted,fontSize:12,marginTop:8},divider:{height:1,backgroundColor:theme.line,marginVertical:12},total:{fontWeight:'800',color:theme.blue},label:{fontSize:12,fontWeight:'700',color:theme.ink,marginTop:13,marginBottom:7},input:{backgroundColor:'white',borderWidth:1,borderColor:theme.line,borderRadius:12,padding:14,color:theme.ink,fontSize:14},row:{flexDirection:'row',gap:12},note:{fontSize:10,color:theme.muted,lineHeight:16,marginTop:10}});
