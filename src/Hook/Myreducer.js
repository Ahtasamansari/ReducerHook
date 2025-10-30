
export const myReducer = (state = { count: 0 }, action) => {
     switch (action.type) {
          case "increaseByOne":
               return { ...state, count: state.count + 1 }
          case "decreaseByOne":
               return { ...state, count: state.count - 1 }
          case "increaseByFive":
               return { ...state, count: state.count + 5 }
          case "decreaaseByFive":
               return { ...state, count: state.count - 5 }

          default:
               break;

     }
}
