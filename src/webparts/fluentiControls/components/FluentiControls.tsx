import * as React from 'react';
// import styles from './FluentiControls.module.scss';
import type { IFluentiControlsProps } from './IFluentiControlsProps';
import { TextField,Dropdown,ChoiceGroup,ComboBox, Toggle, Slider, Checkbox, PrimaryButton, DefaultButton, SearchBox } from '@fluentui/react';
 const  FluentiControls:React.FC<IFluentiControlsProps>=(props)=>{
  return(
    <>
<form>
  <h4>We are Designing SPFX Fluentui Controls Form</h4>
  <hr/>
  <SearchBox placeholder='search here..' iconProps={{iconName:'search'}}/>
  <br/>
  <TextField type='text' placeholder='Vijay Thapak' label='Name'
  iconProps={{iconName:'people'}}
  
  />
  <TextField type='email' placeholder='vijay.t@gmail.com' label='Email'
  iconProps={{iconName:'mail'}}
  />
  <TextField type='password' canRevealPassword={true} label='Password'/>
  <TextField type='file' label='Upload File'/>
  <TextField prefix='$' label='Salary' suffix='USD' disabled/>
  <TextField multiline rows={5} label='Address'/>
  {/* Dropdown ChoiceGroup(Radio Button) Combobox */}
  <Dropdown
  options={[
    {key:'IT',text:'IT'},
    {key:'HR',text:'HR'}
  ]}
  label='Department'
  placeholder='--select--'
  multiSelect
  />
  <ChoiceGroup
  options={[
    {key:'Male',text:'Male'},
    {key:'Female',text:'Female'}
  ]}
  label='Gender'
  />
  <ComboBox
  options={[
    {
      key:'Option 1',text:'Option 1'
    },
      {
      key:'Option 2',text:'Option 2'
    },
      {
      key:'Option 3',text:'Option 3'
    },
      {
      key:'Option 4',text:'Option 4'
    }
  ]}
  label='Combo Box'
  allowFreeform
  autoComplete='on'
  multiSelect
  />
  {/* toggle checkbox Slider  button*/}
  <Toggle label="Permissio"
  offText='OFF' onText='ON'
  />
  <Slider label='Score'
  min={1}
  max={100}
  step={3}
  />
  <Checkbox label='Yes'/>
  <br/>
  <PrimaryButton text='Save' iconProps={{iconName:'save'}}/>
  <DefaultButton text='Default' style={{marginLeft:8}}/>
</form>
    </>
  )
}
export default FluentiControls;
