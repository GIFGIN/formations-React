
function ProfilePicture(){

 const ImageUrl = "./src/assets/ultime.jpeg";

 const handeleClick = (e) => e.target.style.display = "none";

 return(<img onClick={(e) => handeleClick(e) } src={ImageUrl}></img>);
}
export default ProfilePicture;