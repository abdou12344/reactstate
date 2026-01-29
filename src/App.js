import React from 'react';
import './App.css';
import Profile from './composant/Profile';
class App extends React.Component{
  constructor(){
    super()
    this.state={
                 Personne : [{ fullName:'jihen',bio:'lovely', imgSrc:'https://tse3.mm.bing.net/th/id/OIP.UQCw7LAZW2v_sy-6mOiiVgHaHO?rs=1&pid=ImgDetMain&o=7&rm=3', profession:'ata'}] ,
                 show:false
    }
  }
  montre=()=>this.setState({show:!this.state.show})
  render(){
    return(
      <div>
        <button onClick={this.montre}>{this.state.show?'hide':'show'}</button> 
        {this.state.show && this.state.Personne.map((el,i)=> <Profile key={i} el={el}/>)}
        

      </div>
    )
  }
}



export default App;
