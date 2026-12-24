const USERS_KEY="swiftship_users", SHIPMENTS_KEY="swiftship_shipments", SESSION_KEY="swiftship_session";
export const storage={
 users:()=>JSON.parse(localStorage.getItem(USERS_KEY)||"[]"),
 saveUsers:(v)=>localStorage.setItem(USERS_KEY,JSON.stringify(v)),
 shipments:()=>JSON.parse(localStorage.getItem(SHIPMENTS_KEY)||"[]"),
 saveShipments:(v)=>localStorage.setItem(SHIPMENTS_KEY,JSON.stringify(v)),
 session:()=>JSON.parse(localStorage.getItem(SESSION_KEY)||"null"),
 saveSession:(v)=>localStorage.setItem(SESSION_KEY,JSON.stringify(v)),
 clearSession:()=>localStorage.removeItem(SESSION_KEY)
};
export function seedDemo(){
 const users=storage.users();
 if(!users.some(u=>u.email==="admin@swiftship.demo")) users.push({id:"admin-1",name:"SwiftShip Admin",email:"admin@swiftship.demo",password:"Admin123!",role:"admin"});
 if(!users.some(u=>u.email==="customer@swiftship.demo")) users.push({id:"customer-1",name:"Demo Customer",email:"customer@swiftship.demo",password:"Customer123!",role:"customer"});
 storage.saveUsers(users);
 if(!storage.shipments().length) storage.saveShipments([
 {id:"demo-1",trackingId:"SW-DEMO-482910",userId:"customer-1",sender:"Ayesha Khan",receiver:"Ali Raza",from:"Karachi",to:"Lahore",weight:2,category:"Parcel",deliveryType:"Express",price:610,status:"In Transit",createdAt:new Date().toISOString(),history:[{status:"Pending",note:"Booking confirmed",date:new Date().toISOString()},{status:"Picked Up",note:"Collected from sender",date:new Date().toISOString()},{status:"In Transit",note:"Moving through sorting hub",date:new Date().toISOString()}]}
 ]);
}