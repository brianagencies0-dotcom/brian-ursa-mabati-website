
import Container from "../common/Container";
import CategoryCard from "./CategoryCard";
import { whatsappLink } from "../../data/companyInfo";

const CategoryGrid = ({ categories }) => {
  if (!categories?.length) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center">
        <h3 className="text-xl font-bold text-gray-900">
          Categories Coming Soon
        </h3>

        <p className="mt-3 text-sm leading-7 text-muted">
          We are updating our roofing categories. Contact Brian
          for product information and assistance.
        </p>
      </div>
    );
  }

  return (
    <Container>
      <div className="grid items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const enquiryMessage = `Hello Brian, I am interested in ${category.name}. Please share more information and available options.`;

          const enquiryLink = `${whatsappLink}?text=${encodeURIComponent(
            enquiryMessage
          )}`;

          return (
            <CategoryCard
              key={category.id}
              category={category}
              href={enquiryLink}
              linkLabel="Enquire About Category"
              external
            />
          );
        })}
      </div>
    </Container>
  );
};

export default CategoryGrid;
