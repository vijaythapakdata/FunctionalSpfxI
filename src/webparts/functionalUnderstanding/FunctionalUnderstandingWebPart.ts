import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField, PropertyPaneDropdown
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import * as strings from 'FunctionalUnderstandingWebPartStrings';
import FunctionalUnderstanding from './components/FunctionalUnderstanding';
import { IFunctionalUnderstandingProps } from './components/IFunctionalUnderstandingProps';
export interface IFunctionalUnderstandingWebPartProps {
  ListName: string;
  DropdownField: string
}
export default class FunctionalUnderstandingWebPart extends BaseClientSideWebPart<IFunctionalUnderstandingWebPartProps> {
  public render(): void {
    const element: React.ReactElement<IFunctionalUnderstandingProps> = React.createElement(
      FunctionalUnderstanding,
      {
        ListName: this.properties.ListName,
        siteurl: this.context.pageContext.web.absoluteUrl,
        userName: this.context.pageContext.user.displayName,
        DropdownField: this.properties.DropdownField
      }
    );

    ReactDom.render(element, this.domElement);
  }
  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }
  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }
  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('ListName', {
                  label: strings.ListFieldLabel
                }),
                PropertyPaneDropdown('DropdownField', {
                  label: 'Dropdown',
                  options: [
                    { key: 'Option 1', text: 'Option 1' },
                    {
                      key: 'Option 2', text: 'Option 2'
                    }
                  ]
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
