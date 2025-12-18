import {
  BoxTitle,
  CardHeader,
  CardSubtitle,
  CardTitle,
  ComparisonCard,
  ContentSection,
  DecisionAnswer,
  DecisionContent,
  DecisionIcon,
  DecisionItem,
  DecisionList,
  DecisionQuestion,
  DecisionTitle,
  DecisionTreeCard,
  GridContainer,
  Highlight,
  IconLarge,
  StyledList,
  WhiteBox
} from '../styles/styledComponents';

export default function BestPracticesTab() {
  return (
    <div>
      {/* Quick Comparison */}
      <GridContainer>
        {/* TanStack Query */}
        <ComparisonCard 
          gradient="linear-gradient(135deg, #E6F7F8 0%, #B3E5EA 50%, #E6F7F8 100%)"
          borderColor="#027C89"
        >
          <CardHeader>
            <IconLarge>🌐</IconLarge>
            <div>
              <CardTitle color="#027C89">TanStack Query</CardTitle>
              <CardSubtitle color="#035F6A">Server State Management</CardSubtitle>
            </div>
          </CardHeader>

          <ContentSection>
            <WhiteBox borderColor="#027C89">
              <BoxTitle>✅ Use For:</BoxTitle>
              <StyledList>
                <li>• API data fetching</li>
                <li>• Caching server responses</li>
                <li>• Background sync</li>
                <li>• Pagination/Infinite scroll</li>
              </StyledList>
            </WhiteBox>

         
          </ContentSection>
        </ComparisonCard>

        {/* Zustand */}
        <ComparisonCard 
          gradient="linear-gradient(135deg, #FFF4E6 0%, #FFDDAA 50%, #FFF4E6 100%)"
          borderColor="#FFAC51"
        >
          <CardHeader>
            <IconLarge>🎨</IconLarge>
            <div>
              <CardTitle color="#D68A2E">Zustand</CardTitle>
              <CardSubtitle color="#B8751F">Client State Management</CardSubtitle>
            </div>
          </CardHeader>

          <ContentSection>
            <WhiteBox borderColor="#FFAC51">
              <BoxTitle>✅ Use For:</BoxTitle>
              <StyledList>
                <li>• UI state (modals, theme)</li>
                <li>• User preferences</li>
                <li>• Form state</li>
                <li>• Local app config</li>
              </StyledList>
            </WhiteBox>

          </ContentSection>
        </ComparisonCard>
      </GridContainer>

    

      {/* Visual Decision Tree */}
      <DecisionTreeCard>
        <DecisionTitle>
          <span style={{ fontSize: '2.25rem' }}>🤔</span>
          Quick Decision Guide
        </DecisionTitle>

        <DecisionList>
          <DecisionItem 
            gradient="linear-gradient(90deg, #E6F7F8 0%, #B3E5EA 100%)"
            borderColor="#027C89"
          >
            <DecisionIcon>❓</DecisionIcon>
            <DecisionContent>
              <DecisionQuestion>Does it come from an API?</DecisionQuestion>
              <DecisionAnswer>
                → Use <Highlight color="#027C89" bg="#B3E5EA">TanStack Query</Highlight>
              </DecisionAnswer>
            </DecisionContent>
          </DecisionItem>

          <DecisionItem 
            gradient="linear-gradient(90deg, #FFF4E6 0%, #FFDDAA 100%)"
            borderColor="#FFAC51"
          >
            <DecisionIcon>❓</DecisionIcon>
            <DecisionContent>
              <DecisionQuestion>Is it local UI state?</DecisionQuestion>
              <DecisionAnswer>
                → Use <Highlight color="#D68A2E" bg="#FFDDAA">Zustand</Highlight>
              </DecisionAnswer>
            </DecisionContent>
          </DecisionItem>

          <DecisionItem 
            gradient="linear-gradient(90deg, #fee2e2 0%, #fecaca 100%)"
            borderColor="#dc2626"
          >
            <DecisionIcon>⚠️</DecisionIcon>
            <DecisionContent>
              <DecisionQuestion>Don't use Zustand for server data!</DecisionQuestion>
              <DecisionAnswer>You'll lose caching, background sync, and error handling</DecisionAnswer>
            </DecisionContent>
          </DecisionItem>

          <DecisionItem 
            gradient="linear-gradient(90deg, #F7BCAA 0%, #FFDDAA 100%)"
            borderColor="#FFAC51"
          >
            <DecisionIcon>💡</DecisionIcon>
            <DecisionContent>
              <DecisionQuestion>Best Practice:</DecisionQuestion>
              <DecisionAnswer>Server data → TanStack Query | UI state → Zustand | Use them together!</DecisionAnswer>
            </DecisionContent>
          </DecisionItem>
        </DecisionList>
      </DecisionTreeCard>

    </div>
  );
}

