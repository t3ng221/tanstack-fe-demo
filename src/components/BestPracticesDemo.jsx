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
import DemoSection from './DemoSection';

export default function BestPracticesDemo() {
  return (
    <DemoSection
      title="🎯 Best Practices"
      description="When to use what?"
   
    >
      {/* Quick Comparison */}
      <GridContainer>
        {/* TanStack Query */}
        <ComparisonCard 
          gradient="linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #dbeafe 100%)"
          borderColor="#60a5fa"
        >
          <CardHeader>
            <IconLarge>🌐</IconLarge>
            <div>
              <CardTitle color="#1e3a8a">TanStack Query</CardTitle>
              <CardSubtitle color="#1e40af">Server State Management</CardSubtitle>
            </div>
          </CardHeader>

          <ContentSection>
            <WhiteBox borderColor="#93c5fd">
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
          gradient="linear-gradient(135deg, #e9d5ff 0%, #d8b4fe 50%, #e9d5ff 100%)"
          borderColor="#a855f7"
        >
          <CardHeader>
            <IconLarge>🎨</IconLarge>
            <div>
              <CardTitle color="#581c87">Zustand</CardTitle>
              <CardSubtitle color="#6b21a8">Client State Management</CardSubtitle>
            </div>
          </CardHeader>

          <ContentSection>
            <WhiteBox borderColor="#c084fc">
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
            gradient="linear-gradient(90deg, #dbeafe 0%, #bfdbfe 100%)"
            borderColor="#2563eb"
          >
            <DecisionIcon>❓</DecisionIcon>
            <DecisionContent>
              <DecisionQuestion>Does it come from an API?</DecisionQuestion>
              <DecisionAnswer>
                → Use <Highlight color="#1d4ed8" bg="#bfdbfe">TanStack Query</Highlight>
              </DecisionAnswer>
            </DecisionContent>
          </DecisionItem>

          <DecisionItem 
            gradient="linear-gradient(90deg, #e9d5ff 0%, #d8b4fe 100%)"
            borderColor="#9333ea"
          >
            <DecisionIcon>❓</DecisionIcon>
            <DecisionContent>
              <DecisionQuestion>Is it local UI state?</DecisionQuestion>
              <DecisionAnswer>
                → Use <Highlight color="#7e22ce" bg="#d8b4fe">Zustand</Highlight>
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
            gradient="linear-gradient(90deg, #d1fae5 0%, #a7f3d0 100%)"
            borderColor="#16a34a"
          >
            <DecisionIcon>💡</DecisionIcon>
            <DecisionContent>
              <DecisionQuestion>Best Practice:</DecisionQuestion>
              <DecisionAnswer>Server data → TanStack Query | UI state → Zustand | Use them together!</DecisionAnswer>
            </DecisionContent>
          </DecisionItem>
        </DecisionList>
      </DecisionTreeCard>

    </DemoSection>
  );
}

