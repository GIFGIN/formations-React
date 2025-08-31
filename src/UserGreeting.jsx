import PropTypes from 'prop-types';

function UserGreeting(props){

  const welcomeMessage =  <h2 className="welcome-message">
                          Welcome  {props.username}
                          </h2>

  const loginprompt = <h2 className="login-prompt">
                       Please lo in to continue
                      </h2>

  return(props.isLoggedIn ? welcomeMessage : loginprompt  );
}
UserGreeting.proptypes = {
  isLoggedIn: PropTypes.bool,
  username: PropTypes.string,
}
UserGreeting.defaultProps={
  isLoggedIn : true,
  username : 'devUltime',
}
UserGreeting.defaultProps ={
  isLoggedIn : true,
  username : 'expert',
}
export default UserGreeting;