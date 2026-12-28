import { test as base, expect } from "@playwright/test";
import { Header } from "./fixtures/header";
import { HomePage } from "./fixtures/home-page";
import { Footer } from "./fixtures/footer";

type HomePageFixtures = {
    header: Header;
    homePage: HomePage;
    footer: Footer;
};

const test = base.extend<HomePageFixtures>({
    header: async ({ page }, use) => {
        const header = new Header(page);
        await use(header);
    },
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },
    footer: async ({ page }, use) => {
        const footer = new Footer(page);
        await use(footer);
    },
});

test.describe("Home page", () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.goto();
    });

    test("Header", async ({ page, header }) => {
        await expect(header.logoLink).toBeVisible();

        const navItems = [
            "Início",
            "Sobre Nós",
            "Casos de Estudo",
            "Eventos",
            "Comunidade",
            "Censo",
            "Tutoriais",
            "Recursos",
            "Blog",
            "Regras",
        ];

        for (const name of navItems) {
            await expect(
                page.getByRole("link", { name, exact: true }).first(),
            ).toBeVisible();
        }

        await expect(header.searchInput).toBeVisible();
        await expect(header.searchInput).toBeEmpty();
    });

    test("Content", async ({ homePage }) => {
        for (const text of homePage.textList) {
            await expect(homePage.pageBody).toContainText(text);
        }
    });

    test("Footer", async ({ footer }) => {
        await expect(footer.banner).toBeVisible();
        await expect(footer.projectList).toBeVisible();
        await expect(footer.communityList).toBeVisible();
        await expect(footer.resourcesList.first()).toBeVisible();
        await expect(footer.fundingList).toBeVisible();
        await expect(footer.downloadLink).toBeVisible();
        await expect(footer.featuresLink).toBeVisible();
        await expect(footer.caseStudiesLink).toBeVisible();
        await expect(footer.pluginsLink).toBeVisible();
        await expect(footer.visualChangelogsLink).toBeVisible();
        await expect(footer.getInvolvedLink).toBeVisible();
        await expect(footer.becomeCertifiedMemberLink).toBeVisible();
        await expect(footer.qgisFoundationLink).toBeVisible();
        await expect(footer.projectOrganisationLink).toBeVisible();
        await expect(footer.localUserGroupsLink).toBeVisible();
        await expect(footer.membersBlogsList).toBeVisible();
        await expect(footer.documentationLink).toBeVisible();
        await expect(footer.installationGuideLink).toBeVisible();
        await expect(footer.archiveLink).toBeVisible();
        await expect(footer.roadmapLink).toBeVisible();
        await expect(footer.reportsLink).toBeVisible();
        await expect(footer.booksLink).toBeVisible();
        await expect(footer.supportLink).toBeVisible();
        await expect(footer.qgisDashboardLink).toBeVisible();
        await expect(footer.blogLink).toBeVisible();
        await expect(footer.donateLink).toBeVisible();
        await expect(footer.membershipList).toBeVisible();
        await expect(footer.diversityStatementLink).toBeVisible();
        await expect(footer.codeOfConductLink).toBeVisible();
        await expect(footer.environmentalPolicyLink).toBeVisible();
        await expect(footer.licenseLink).toBeVisible();
        await expect(footer.visualStyleGuideLink).toBeVisible();
        await expect(footer.goodiesLink).toBeVisible();
        await expect(footer.logoImage).toBeVisible();
        await expect(footer.facebookLink).toBeVisible();
        await expect(footer.youtubeLink).toBeVisible();
        await expect(footer.mapstodonLink).toBeVisible();
        await expect(footer.ghLink).toBeVisible();
        await expect(footer.mailLink).toBeVisible();
    });
});
