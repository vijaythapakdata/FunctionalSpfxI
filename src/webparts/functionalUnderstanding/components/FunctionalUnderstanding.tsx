import * as React from 'react';
// import styles from './FunctionalUnderstanding.module.scss';
import type { IFunctionalUnderstandingProps } from './IFunctionalUnderstandingProps';
// import { escape } from '@microsoft/sp-lodash-subset';


const FunctionalUnderstanding :React.FC<IFunctionalUnderstandingProps>=(props)=>{
  return(
    <>
    <p><strong>User Name:</strong>{props.userName}</p>
    <p><strong>List Name:</strong>{props.ListName}</p>
    <p><strong>Site Url:</strong>{props.siteurl}</p>
    <h5>{props.DropdownField}</h5>
    </>
  )
}
export default FunctionalUnderstanding ;