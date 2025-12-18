
import { useUIStore } from '../store/uiStore';
import {
      StyledTabButton,
      TabButtonsContainer
} from '../styles/styledComponents';


const TabsContainer = () => {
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

      return <div>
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
      </div>;
}


export default TabsContainer;