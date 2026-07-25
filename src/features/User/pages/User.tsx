import PageLayout from "@/shared/ui/layouts/PageLayout/PageLayout";
import Tabs from "@/shared/ui/Tab/Tabs";
import { InfiniteTable, PaginatedTable, UserTable } from "../tabs";

function UserPages() {
  const tabsItems = [
    {
      label: "User Table",
      value: "table",
      content: <UserTable />,
    },
    {
      label: "Infinite Table",
      value: "infinite",
      content: <InfiniteTable />,
    },
    {
      label: "Paginated Table",
      value: "pagination",
      content: <PaginatedTable />,
    },
  ];
  return (
    <section>
      <PageLayout title="Users">
        <Tabs tabs={tabsItems} />
      </PageLayout>
    </section>
  );
}

export default UserPages;
