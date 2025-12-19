// import { SignInForm } from '@/app/[locale]/(auth)/sign-in/_components/SignInForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FindIdForm } from './_components/FindIdForm';
import { FindPwForm } from './_components/FindPwForm';
import { cn } from '@/lib/utils';

export default function FindIdPage() {
  return (
    <div className="w-full pt-[18vh] pb-28 flex justify-center items-center auth-bg">
      <div className="w-full max-w-[calc(100%-30px)] sm:max-w-[500px] mx-auto border border-gray-100 bg-white rounded-[4rem] pt-20 pb-16 px-10 shadow-lg">
        <div className="w-full flex flex-col gap-12 justify-center items-center">
          <Tabs defaultValue="find-id" className="w-full gap-4">
            <TabsList className="w-full bg-background rounded-none border-b p-0">
              <TabsTrigger
                value={'find-id'}
                className={cn(
                  'text-lg font-medium bg-background w-full h-auto rounded-none border-0 border-b-2 border-gray-100',
                  'data-[state=active]:text-primary data-[state=active]:border-primary dark:data-[state=active]:border-primary data-[state=active]:shadow-none'
                )}
              >
                아이디 찾기
              </TabsTrigger>
              <TabsTrigger
                value={'find-pw'}
                className={cn(
                  'text-lg font-medium bg-background w-full h-auto rounded-none border-0 border-b-2 border-gray-100',
                  'data-[state=active]:text-primary data-[state=active]:border-primary dark:data-[state=active]:border-primary data-[state=active]:shadow-none'
                )}
              >
                비밀번호 찾기
              </TabsTrigger>
            </TabsList>

            <TabsContent value={'find-id'}>
              <div className="w-full pt-12">
                <FindIdForm />
              </div>
            </TabsContent>

            <TabsContent value={'find-pw'}>
              <div className="w-full pt-12">
                <FindPwForm />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
