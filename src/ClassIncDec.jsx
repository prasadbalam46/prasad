import React from 'react'

class ClassIncDec extends React.Component {
    constructor() {
        super();
        this.state = {
            count: 0
        }
    }
    //  incHandler=() => {
    //     this.setState((prev)=>({
    //          count:prev.count+1
    //     }))
    // }
    //  decHandler=() => {
    //     this.setState((prev)=>({
    //         count: prev.count-1
    //     }))
    // }
        incHandler=() => {
           
                this.setState({count: this.state.count + 1 } )   
            }
        decHandler=() => {
                this.setState({ count: this.state.count - 1 })
            }  
        render() {
            return (
                <div>
                    <h2> ClassIncDec </h2>
                    <h2>{this.state.count}</h2>
                    <button onClick={this.incHandler}>Increment</button>
                    <button onClick={this.decHandler} disabled = {this.state.count === 0}>Decrement</button>
                </div>
            )
        }
    }

export default ClassIncDec