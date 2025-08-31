import profilepic from './assets/ultime.jpeg'

function Card(){
  return(
    <div className='card'>
      <img className="card-image" src={profilepic} alt=""></img>
      <h2 className="card-title">Alchimiste</h2>
      <p className="card-para">le code est un outil <br />
      leplus puissant de la <br />
         planete qui permet de <br />
         faire de toi une personne <br />
         distingue </p>
    </div>
  );
}
export default Card;