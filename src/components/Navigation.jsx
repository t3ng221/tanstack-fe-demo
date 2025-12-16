import { useUIStore } from '../store/uiStore';
import {
    Badge,
    ContentWrapper,
    NavContainer,
    NavHeader,
    NavTitle,
    StyledTabButton,
    TabButtonsContainer,
    TitleIcon,
    TitleTextFull,
    TitleTextShort
} from '../styles/styledComponents';

const TabButton = ({ id, label, icon }) => {
  const { activeTab, setActiveTab } = useUIStore();
  const isActive = activeTab === id;

  return (
    <StyledTabButton
      onClick={() => setActiveTab(id)}
      $isActive={isActive}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </StyledTabButton>
  );
};

export default function Navigation() {
  return (
    <NavContainer>
      <ContentWrapper>
        <NavHeader>
          <NavTitle>
            <TitleIcon>🚀</TitleIcon>
            <TitleTextFull>TanStack Query & Zustand</TitleTextFull>
            <TitleTextShort>TQ & Zustand</TitleTextShort>
          </NavTitle>
          <Badge>Live Demo</Badge>
        </NavHeader>
        
        <TabButtonsContainer>
          <TabButton
            id="infinite-query"
            label="Infinite Query"
            icon="♾️"
          />
          <TabButton
            id="query-invalidation"
            label="Invalidation"
            icon="🔄"
          />
          <TabButton
            id="optimistic-updates"
            label="Optimistic"
            icon="⚡"
          />
          <TabButton
            id="mutation-cancellation"
            label="Cancellation"
            icon="🛑"
          />
          <TabButton
            id="best-practices"
            label="Best Practices"
            icon="🎯"
          />
        </TabButtonsContainer>
      </ContentWrapper>
    </NavContainer>
  );
}
