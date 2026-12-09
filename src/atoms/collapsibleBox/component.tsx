import React from 'react';

import { getClassName } from '@kibalabs/core';
import { ISingleAnyChildProps } from '@kibalabs/core/react';

import './styles.scss';
import type { IComponentProps } from '../../model/componentProps';
import { KibaIcon } from '../../particles/kibaIcon';
import { HidingView } from '../../wrappers/hidingView';


interface ICollapsibleBoxProps extends IComponentProps, ISingleAnyChildProps {
  headerView: React.ReactNode;
  isCollapsed: boolean;
  onCollapseToggled(): void;
  shouldSkipRenderingWhenCollapsed?: boolean;
  expandIconId?: string;
  collapseIconId?: string;
  shouldHideIndicator?: boolean;
}

export function CollapsibleBox({
  className = '',
  variant = 'default',
  ...props
}: ICollapsibleBoxProps): React.ReactElement {
  const onCollapseToggled = (): void => {
    props.onCollapseToggled();
  };
  const onKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onCollapseToggled();
    }
  };
  return (
    <div
      id={props.id}
      className={getClassName(CollapsibleBox.displayName, className, props.isCollapsed && 'collapsed', ...(variant?.split('-') || []))}
      style={props.style}
    >
      <div
        role='button'
        tabIndex={0}
        className='KibaCollapsibleBoxHeader'
        onClick={onCollapseToggled}
        onKeyDown={onKeyDown}
      >
        {props.headerView}
        {!props.shouldHideIndicator && (
          <KibaIcon iconId={props.isCollapsed ? (props.expandIconId || 'ion-chevron-down') : (props.collapseIconId || 'ion-chevron-up')} />
        )}
      </div>
      {(!props.isCollapsed || !props.shouldSkipRenderingWhenCollapsed) && (
        <HidingView isHidden={props.isCollapsed}>
          <div className='KibaCollapsibleBoxContent'>
            {props.children}
          </div>
        </HidingView>
      )}
    </div>
  );
}
CollapsibleBox.displayName = 'KibaCollapsibleBox';
