import React, { AnchorHTMLAttributes } from 'react';

import { deepCompare, getClassName } from '@kibalabs/core';
import MarkdownToJsx from 'markdown-to-jsx/react';

import { Link } from '../../atoms/link';
import { PrettyText } from '../../atoms/prettyText';
import type { TextAlignment, TextTag } from '../../particles/text';
import { getVariant } from '../../util';

function MarkdownLink(props: AnchorHTMLAttributes<HTMLAnchorElement>): React.ReactElement {
  return (
    <Link
      target={props.href || '#'}
      text={String(React.Children.toArray(props.children)[0]) || ''}
    />
  );
}

interface IMarkdownTextProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  source: string;
  textAlignment?: TextAlignment;
  textVariant?: string;
  textTag?: TextTag;
}

const MarkdownTextComponent = function MarkdownTextComponent(props: IMarkdownTextProps): React.ReactElement {
  const content = props.source.replace(/\n\n/g, '\n<br/>').replace(/\n/g, '  \n');

  return (
    <PrettyText
      id={props.id}
      className={getClassName(MarkdownText.displayName, props.className)}
      style={props.style}
      variant={getVariant(props.textVariant, 'unmargined')}
      tag={props.textTag}
      alignment={props.textAlignment}
    >
      <MarkdownToJsx
        options={{
          forceWrapper: true,
          disableParsingRawHTML: true,
          wrapper: React.Fragment,
          overrides: {
            a: {
              component: MarkdownLink,
            },
          },
        }}
      >
        {content}
      </MarkdownToJsx>
    </PrettyText>
  );
};
export const MarkdownText = React.memo(MarkdownTextComponent, deepCompare);

MarkdownText.displayName = 'KibaMarkdownText';
