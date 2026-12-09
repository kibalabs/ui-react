import React from 'react';

import { getClassName } from '@kibalabs/core';
import { OptionalProppedElement } from '@kibalabs/core/react';

import './styles.scss';
import { Alignment } from '../../model/alignment';
import { InputType } from '../../model/inputType';
import { PaddingSize } from '../../particles/dimensions/sizing';
import type { IIconProps } from '../../particles/icon';
import { InputFrame } from '../inputFrame/component';
import { IMoleculeProps } from '../moleculeProps';

const getAutocompleteType = (inputType: InputType): string | undefined => {
  if (inputType === InputType.Email) {
    return 'email';
  }
  if (inputType === InputType.Url) {
    return 'url';
  }
  return undefined;
};

export interface ISingleLineInputProps extends IMoleculeProps {
  value: string | null;
  isEnabled?: boolean;
  placeholderText?: string;
  messageText?: string;
  inputType?: InputType;
  name?: string;
  label?: string;
  inputWrapperVariant?: string;
  shouldAutofocus?: boolean;
  shouldHideNumberSpinButtons?: boolean;
  shouldStopNumberScrolling?: boolean;
  iconRight?: OptionalProppedElement<IIconProps>;
  iconLeft?: OptionalProppedElement<IIconProps>;
  iconGutter?: PaddingSize;
  childAlignment?: Alignment;
  contentAlignment?: Alignment;
  shouldSpellCheck?: boolean;
  onKeyUp?: (key: string) => void;
  onKeyDown?: (key: string) => void;
  onClicked?: () => void;
  onFrameClicked?: () => void;
  onValueChanged: (value: string) => void;
  ref?: React.RefObject<HTMLInputElement | null>;
}

export function SingleLineInput({
  className = '',
  isEnabled = true,
  inputType = InputType.Text,
  ...props
}: ISingleLineInputProps): React.ReactElement {
  const onValueChanged = (event: React.ChangeEvent<HTMLInputElement>): void => {
    if (props.onValueChanged) {
      props.onValueChanged(event.target.value);
    }
  };
  const onKeyUp = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (props.onKeyUp) {
      props.onKeyUp(event.key);
    }
  };
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (props.onKeyDown) {
      props.onKeyDown(event.key);
    }
  };
  const onClicked = (event: React.SyntheticEvent<HTMLInputElement>): void => {
    if (props.onClicked) {
      props.onClicked();
    }
    event.stopPropagation();
  };
  const onWheelCapture = (event: React.WheelEvent<HTMLInputElement>): void => {
    if (props.shouldStopNumberScrolling) {
      event.currentTarget.blur();
    }
  };
  return (
    <InputFrame
      id={props.id}
      className={getClassName(SingleLineInput.displayName, className)}
      style={props.style}
      inputWrapperVariant={props.inputWrapperVariant}
      messageText={props.messageText}
      isEnabled={isEnabled}
      iconRight={props.iconRight}
      iconLeft={props.iconLeft}
      iconGutter={props.iconGutter}
      childAlignment={props.childAlignment}
      contentAlignment={props.contentAlignment}
      onClicked={props.onFrameClicked}
    >
      <input
        id={props.id && `${props.id}-textarea`}
        className={getClassName('KibaSingleLineInputInput', !isEnabled && 'disabled', props.shouldHideNumberSpinButtons && 'hideSpinButtons')}
        type={inputType}
        name={props.name}
        autoComplete={getAutocompleteType(inputType)}
        value={props.value || ''}
        onClick={onClicked}
        onKeyUp={onKeyUp}
        onKeyDown={onKeyDown}
        onChange={onValueChanged}
        aria-label={props.label || props.name || props.placeholderText}
        placeholder={props.placeholderText}
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={props.shouldAutofocus}
        onWheelCapture={onWheelCapture}
        spellCheck={props.shouldSpellCheck}
        ref={props.ref}
      />
    </InputFrame>
  );
}
SingleLineInput.displayName = 'KibaSingleLineInput';
