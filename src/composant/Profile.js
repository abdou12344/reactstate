import React from "react"
class Profile extends React.Component{
    constructor(props){
        super(props)
        this.state={
            count:0

        }
    }
    componentDidMount(){
        setInterval(() => {this.setState({count:this.state.count+1})
            
        },1000);
    }
    render(){
        return(
            <div>
                <h1>{this.state.count}</h1>
                <h2>{this.props.el.fullName}</h2>
                <h3>{this.props.el.bio}</h3>
                <h4>{this.props.el.profession}</h4>
                <img  style={{width:'300px'}}src={this.props.el.imgSrc} alt='not found'/>

            </div>
        )
    }
}
export default Profile