import React from 'react';
import {
    CodeBlock,
    CodeContainer,
    Content,
    Description,
    Header,
    SectionContainer,
    ShowCodeButton,
    Title
} from '../styles/styledComponents';

export default function DemoSection({ title, description, children, codeExample }) {
  const [showCode, setShowCode] = React.useState(false);

  return (
    <SectionContainer>
      <Header>
        <Title>{title}</Title>
        <Description>{description}</Description>
      </Header>

      <Content>
        {children}
      </Content>

      {codeExample && (
        <CodeContainer>
          <ShowCodeButton onClick={() => setShowCode(!showCode)}>
            <span>{showCode ? '👇' : '👉'}</span>
            {showCode ? 'Hide Code' : 'Show Code'}
          </ShowCodeButton>
          
          {showCode && (
            <CodeBlock>
              <code>{codeExample}</code>
            </CodeBlock>
          )}
        </CodeContainer>
      )}
    </SectionContainer>
  );
}
